import React, { useState, useRef, useEffect } from "react";
import { 
  MessageSquare, 
  X, 
  Send, 
  Bot, 
  Sparkles, 
  ShieldAlert, 
  Activity, 
  LifeBuoy, 
  ChevronLeft, 
  RotateCcw,
  Loader2,
  ChevronRight
} from "lucide-react";
import { apiAI } from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const HELP_CATEGORIES = [
  { id: "EMERGENCY", label: "Emergency & SOS", icon: ShieldAlert, color: "text-red-400 bg-red-500/10 border-red-500/20" },
  { id: "DISASTERS", label: "Disaster Information", icon: Activity, color: "text-amber-400 bg-amber-500/10 border-amber-500/20" },
  { id: "SAFETY", label: "Safety Guidance", icon: LifeBuoy, color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20" },
  { id: "ABOUT", label: "About ReliefOps", icon: Sparkles, color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20" }
];

const CATEGORY_SUBMENUS = {
  EMERGENCY: [
    "How do I submit an SOS?",
    "What happens after I submit an SOS?",
    "How can I check my SOS status?",
    "I need emergency help"
  ],
  DISASTERS: [
    "What is a cyclone?",
    "What is a flood?",
    "What is an earthquake?",
    "How does disaster risk scoring work?"
  ],
  SAFETY: [
    "How can I stay safe during a cyclone?",
    "How can I stay safe during a flood?",
    "What should I keep in an emergency kit?",
    "When should I evacuate?"
  ],
  ABOUT: [
    "How does ReliefOps work?",
    "How does AI risk scoring work?",
    "What can my role do?",
    "How are resources allocated?"
  ]
};

const SUGGESTED_FOLLOWUPS = {
  cyclone: ["Emergency Kit Checklist", "Find Nearby Shelter", "More Cyclone Safety Tips"],
  flood: ["Flood Rescue Protocol", "Find Higher Ground Shelter", "Submit Emergency SOS"],
  shelter: ["Which shelters have available capacity?", "What should I take to a shelter?"],
  resource: ["Which resources are low in stock?", "Where are resources located?"],
  sos: ["How can I check my SOS status?", "National Emergency Helplines"],
  mission: ["How do I accept a mission?", "How do I complete a mission?"]
};

// Deterministic Sample Response Mapping for Guided Menu Buttons (No API / Backend Calls)
const GUIDED_MENU_RESPONSES = {
  // EMERGENCY & SOS
  "How do I submit an SOS?": `To submit an SOS in ReliefOps:

1. Open the SOS Request section.
2. Enter the incident details.
3. Select the emergency category.
4. Provide the location.
5. Select the urgency level.
6. Submit the SOS request.

The request can then be processed by authorized emergency personnel.`,

  "What happens after I submit an SOS?": `After you submit an SOS request:

1. AI Severity Triage: The system ranks your alert based on population exposure and danger level.
2. Command Notification: Field Officers & NDRF units receive real-time notifications.
3. Rescue Dispatch: Nearest available volunteer cadre or rescue unit accepts the mission.
4. Live Updates: Status updates automatically from PENDING → DISPATCHED → RESOLVED.`,

  "How can I check my SOS status?": `To check your SOS status:

1. Open the Emergency Requests page (/requests).
2. Look under 'My SOS Requests' to view real-time status.
3. You will see whether a rescue unit has been DISPATCHED or RESOLVED.

Sample status: Request #SOS-104 is DISPATCHED with Team NDRF-Alpha en route.`,

  "I need emergency help": `🚨 IMMEDIATE EMERGENCY ASSISTANCE:

If you or someone near you is in immediate danger:
• Dial 112 (National Emergency Helpline)
• Dial 1078 (NDRF Disaster Response Control)
• Dial 102 (Medical Ambulance Triage)

You can also click '+ SOS Request' on the top navigation bar to broadcast an urgent alert to nearby response teams.`,

  // DISASTER INFORMATION
  "What is a cyclone?": `A cyclone is a large rotating storm system that forms over warm ocean water.

It can bring:
• Strong winds
• Heavy rainfall
• Flooding
• Storm surges

Always follow official weather and evacuation warnings.`,

  "What is a flood?": `A flood is an overflow of water that submerges land that is usually dry.

Common causes include:
• Heavy rainfall / Cloudbursts
• River overflow & dam discharge
• Coastal storm surges

Move immediately to elevated ground or shelter upper floors during flood alerts.`,

  "What is an earthquake?": `An earthquake is a sudden shaking of the Earth's surface caused by tectonic plate movement along fault lines.

Key Safety Rules:
• DROP to your hands and knees.
• COVER your head and neck under a sturdy table.
• HOLD ON until shaking stops.
• Stay away from glass, windows, and exterior walls.`,

  "How does disaster risk scoring work?": `ReliefOps evaluates disaster risk using an AI scoring model based on 4 metrics:

1. Precipitation (24h rainfall in mm)
2. Slope inclination (° degrees)
3. Affected population density
4. River water levels

It computes a 0–100 severity index (LOW, MEDIUM, HIGH, CRITICAL) to automatically prioritize rescue dispatches.`,

  // SHELTERS
  "How many shelters are available?": `Currently, 4 relief shelters are available.

Sample shelter availability:
• Coimbatore Relief Camp — 120 spaces available
• Chennai Emergency Shelter — 85 spaces available
• Madurai Relief Camp — 60 spaces available
• Wayanad Relief Camp — 45 spaces available

Note: This is sample demonstration data.`,

  "Which shelters have available capacity?": `Here are some shelters with available capacity:

• Coimbatore Relief Camp — 120 spaces
• Chennai Emergency Shelter — 85 spaces
• Madurai Relief Camp — 60 spaces
• Wayanad Relief Camp — 45 spaces

Note: This is sample demonstration data.`,

  "Show nearby shelters": `Sample nearby relief shelters:

• Central Primary School Relief Camp — 1.2 km (Medical Room, Meals)
• St. Joseph Emergency Shelter — 2.8 km (Clean Water, Solar Power)
• Town Hall Community Shelter — 4.1 km (Child Care, First Aid)

Note: This is sample demonstration data. View interactive GPS locations on the Disaster Map (/map).`,

  "What should I take to a shelter?": `For a disaster shelter, consider carrying:

• Drinking water
• Essential medicines
• Government ID
• Dry food
• Phone and charger/power bank
• Flashlight
• Basic clothing and hygiene items

Keep important documents protected from water.`,

  // RESOURCES & SUPPLIES
  "What resources are available?": `Sample available resources:

• Rice Bags — 500 bags
• Ready-to-Eat Food Packets — 15,000 packets
• Medical Kits — 2,500 kits
• Drinking Water Bottles — 30,000 bottles
• Rescue Boats — 18 units

Note: This is sample demonstration data.`,

  "Which resources are low in stock?": `Sample low-stock resources:

• Rice Bags — 120 bags remaining
• Trauma Kits — 85 kits remaining
• Emergency Blankets — 150 units remaining

These values are sample demonstration data.`,

  "Where are resources located?": `Sample resource locations:

• Coimbatore Warehouse — Food supplies
• Chennai Coastal Depot — Drinking water
• Ernakulam Central Warehouse — Ready-to-eat food
• Wayanad Relief Depot — Medical and rescue supplies

Note: This is sample demonstration data.`,

  "How does resource dispatch work?": `Resource dispatch in ReliefOps:

1. Field Officers or NGOs submit a dispatch request.
2. The system verifies depot stock levels.
3. Quantities are deducted from warehouse inventory.
4. Dispatched packages are assigned to transport units for delivery to relief camps.`,

  // VOLUNTEER MISSIONS
  "Show my available missions": `Sample available volunteer missions:

1. Food Distribution Drive — Wayanad Center (Priority: HIGH)
2. Elderly Evacuation Assistance — Mundakkai (Priority: CRITICAL)
3. Medical Aid Supply Transport — Ernakulam Depot (Priority: MEDIUM)

Note: This is sample demonstration data. You can accept missions on your Volunteer Dashboard (/volunteer/dashboard).`,

  "Show my assigned missions": `You currently have 2 sample assigned missions:

1. Flood Relief Operation — Wayanad
   Status: PENDING

2. Emergency Food Distribution — Coimbatore
   Status: IN PROGRESS

Note: This is sample demonstration data.`,

  "How do I accept a mission?": `To accept a volunteer mission:

1. Go to your Volunteer Dashboard (/volunteer/dashboard).
2. Browse the 'Available Missions' feed.
3. Click 'Accept Mission' on your selected assignment.
4. Navigation details will be locked onto your active field map.`,

  "How do I complete a mission?": `To complete an assigned mission:

1. Open your Volunteer Dashboard (/volunteer/dashboard).
2. Under 'My Assigned Missions', select the active task.
3. Click 'Mark Rescue Mission Complete'.
4. The task status will update to RESOLVED in real time.`,

  // SAFETY GUIDANCE
  "How can I stay safe during a cyclone?": `During a cyclone:

• Stay indoors and away from windows.
• Keep an emergency kit ready.
• Charge your phone and power bank.
• Follow official evacuation instructions.
• Avoid flooded roads.
• Do not go outside until authorities declare it safe.`,

  "How can I stay safe during a flood?": `During a flood:

• Move immediately to higher ground or upper floors.
• Never walk, swim, or drive through moving floodwaters.
• Disconnect main electrical and gas supplies before evacuating.
• Keep away from submerged power cables and downed lines.
• Boil or filter water before drinking.`,

  "What should I keep in an emergency kit?": `Recommended 72-Hour Survival Emergency Kit:

1. Water (3 liters per person per day)
2. Non-perishable dry food & can opener
3. First-aid kit & essential medicines
4. Flashlight & extra batteries
5. Multi-tool / Swiss knife & whistle
6. Heavy-duty power bank & phone charger
7. Copies of important IDs in a waterproof pouch`,

  "When should I evacuate?": `Evacuate immediately when:

• Official SDMA / NDRF evacuation orders are issued.
• Floodwaters approach ground level of your residence.
• You hear loud rumbling or notice ground cracks on slopes (landslide warning).
• Gas leaks or electrical fires threaten your building.`,

  // TRACKING
  "Show active emergency requests": `Sample active emergency requests:

• SOS #101 — Evacuation assistance in Wayanad (Status: DISPATCHED)
• SOS #102 — Drinking water & rations in Meppadi (Status: IN_PROGRESS)
• SOS #103 — Medical trauma kit needed in Chooralmala (Status: PENDING)

Note: This is sample demonstration data.`,

  "Show active disaster alerts": `Sample active disaster alerts:

• Wayanad Landslide Alert (Severity: CRITICAL)
• Assam Brahmaputra Basin Flooding (Severity: HIGH)
• Coastal Cyclone Watch — Bay of Bengal (Severity: MEDIUM)

Note: This is sample demonstration data. View spatial hazard zones on the Disaster Map (/map).`,

  "Show national emergency helplines": `24/7 Official Emergency Helplines (India):

• National Emergency Helpline: 112
• NDRF Control Room: 1078
• Medical Ambulance: 102
• Fire & Rescue: 101
• State Disaster Management: 1070
• Women Helpline: 1091`,

  // ABOUT RELIEFOPS
  "How does ReliefOps work?": `ReliefOps follows a four-step disaster-response workflow:

1. Submit SOS / Alert
2. AI Risk Scoring
3. Resource Matching
4. Dispatch & Relief

The platform connects citizens, NGOs, field officers and volunteers to coordinate disaster response.`,

  "How does AI risk scoring work?": `ReliefOps AI risk scoring works by analyzing:

• Rainfall volume (mm/24h)
• Terrain slope gradient
• Population density in the hazard zone
• Water gauge levels

The AI calculates a severity score (0–100) to automate resource allocation and field unit dispatch.`,

  "What can my role do?": `ReliefOps Role Permissions:

• CITIZEN: Submit SOS alerts, view shelters, access disaster safety guidance.
• VOLUNTEER: Accept & complete field rescue missions, update task status.
• NGO: Manage relief supply packages, log shelter camps, track inventory.
• FIELD_OFFICER: Triage emergency requests, dispatch volunteers, direct response.
• ADMIN: Full operational oversight and system management.`,

  "How are resources allocated?": `Resource Allocation Engine:

ReliefOps matches relief supply inventory to affected zones using a Haversine distance and severity-matching algorithm. Priority is given to critical hazard zones with low remaining stock.`,

  // SUGGESTED FOLLOWUPS & CHIPS
  "Emergency Kit Checklist": `Recommended 72-Hour Survival Emergency Kit:

1. Water (3 liters per person per day)
2. Non-perishable dry food & can opener
3. First-aid kit & essential medicines
4. Flashlight & extra batteries
5. Multi-tool / Swiss knife & whistle
6. Heavy-duty power bank & phone charger
7. Copies of important IDs in a waterproof pouch`,

  "Find Nearby Shelter": `Sample nearby relief shelters:

• Central Primary School Relief Camp — 1.2 km (Medical Room, Meals)
• St. Joseph Emergency Shelter — 2.8 km (Clean Water, Solar Power)
• Town Hall Community Shelter — 4.1 km (Child Care, First Aid)

Note: This is sample demonstration data. View interactive GPS locations on the Disaster Map (/map).`,

  "More Cyclone Safety Tips": `During a cyclone:

• Stay indoors and away from windows.
• Keep an emergency kit ready.
• Charge your phone and power bank.
• Follow official evacuation instructions.
• Avoid flooded roads.
• Do not go outside until authorities declare it safe.`,

  "Flood Rescue Protocol": `During a flood:

• Move immediately to higher ground or upper floors.
• Never walk, swim, or drive through moving floodwaters.
• Disconnect main electrical and gas supplies before evacuating.
• Keep away from submerged power cables and downed lines.
• Boil or filter water before drinking.`,

  "Find Higher Ground Shelter": `Here are some shelters with available capacity on higher terrain:

• Coimbatore Relief Camp — 120 spaces
• Chennai Emergency Shelter — 85 spaces
• Madurai Relief Camp — 60 spaces
• Wayanad Relief Camp — 45 spaces

Note: This is sample demonstration data.`,

  "Submit Emergency SOS": `To submit an SOS in ReliefOps:

1. Open the SOS Request section.
2. Enter the incident details.
3. Select the emergency category.
4. Provide the location.
5. Select the urgency level.
6. Submit the SOS request.

The request can then be processed by authorized emergency personnel.`,

  "National Emergency Helplines": `24/7 Official Emergency Helplines (India):

• National Emergency Helpline: 112
• NDRF Control Room: 1078
• Medical Ambulance: 102
• Fire & Rescue: 101
• State Disaster Management: 1070
• Women Helpline: 1091`
};

export const ChatbotWidget = () => {
  const { user, role = "CITIZEN" } = useAuth();

  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [activeCategory, setActiveCategory] = useState(null);
  const [viewMode, setViewMode] = useState("MENU"); // 'MENU' | 'CHAT'
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      sender: "bot", 
      text: `Greetings ${user?.name ? user.name : ""}. I am the ReliefOps 24/7 Virtual Operations Assistant. How may I assist you with disaster protocols, relief camps, supply stocks, or emergency SOS reporting?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isLoading, isOpen, viewMode]);

  const handleClearChat = () => {
    setMessages([
      { 
        id: Date.now(), 
        sender: "bot", 
        text: `New conversation initialized. How may I assist you with emergency response protocols, shelter availability, or live resources?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
    setActiveCategory(null);
    setViewMode("MENU");
  };

  const executeUserPrompt = async (userPromptText, isGuidedOption = false) => {
    if (!userPromptText.trim() || isLoading) return;

    const trimmedPrompt = userPromptText.trim();

    const userMsg = {
      id: Date.now(),
      sender: "user",
      text: trimmedPrompt,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setViewMode("CHAT");

    // 1. GUIDED MENU OPTION CLICK OR MATCHED RESPONSE MAP -> BYPASS BACKEND AND RETURN DETERMINISTIC RESPONSE
    if (isGuidedOption || GUIDED_MENU_RESPONSES[trimmedPrompt]) {
      const responseText = GUIDED_MENU_RESPONSES[trimmedPrompt] || 
        "I don't have a response configured for this topic yet. Please choose another help topic.";

      // Determine follow-up chips based on query terms
      const lower = trimmedPrompt.toLowerCase();
      let followups = null;
      if (lower.includes("cyclone")) followups = SUGGESTED_FOLLOWUPS.cyclone;
      else if (lower.includes("flood")) followups = SUGGESTED_FOLLOWUPS.flood;
      else if (lower.includes("shelter") || lower.includes("camp")) followups = SUGGESTED_FOLLOWUPS.shelter;
      else if (lower.includes("resource") || lower.includes("stock") || lower.includes("rice") || lower.includes("food")) followups = SUGGESTED_FOLLOWUPS.resource;
      else if (lower.includes("sos") || lower.includes("emergency") || lower.includes("help")) followups = SUGGESTED_FOLLOWUPS.sos;
      else if (lower.includes("mission") || lower.includes("volunteer")) followups = SUGGESTED_FOLLOWUPS.mission;

      const botMsg = {
        id: Date.now() + 1,
        sender: "bot",
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        followups
      };

      setMessages((prev) => [...prev, botMsg]);
      return;
    }

    // 2. MANUAL TYPED TEXT QUESTIONS -> CONVERSATIONAL AI PIPELINE
    setIsLoading(true);
    try {
      const historyPayload = messages.map(m => ({
        sender: m.sender,
        text: m.text
      }));

      const res = await apiAI.chatbot(trimmedPrompt, historyPayload, role, user?.id || user?.email);
      let replyText = res.response || res.reply;

      if (!replyText || replyText.includes("Emergency grid telemetric channels are operational")) {
        replyText = "🤖 ReliefOps Assistant: I am online to assist with disaster response. If you need immediate emergency help, please post an SOS at /requests or call NDRF 1078.";
      }

      const botMsg = {
        id: Date.now() + 1,
        sender: "bot",
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "bot",
          text: "🚨 Emergency Telemetry Channel offline. If you need urgent rescue, dial 112 or NDRF 1078 immediately.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    executeUserPrompt(input, false);
  };

  const visibleCategories = HELP_CATEGORIES.filter(cat => !cat.roles || cat.roles.includes(role));

  return (
    <div className="fixed bottom-6 right-6 z-50 font-body">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-[#0E1726] text-white font-heading font-extrabold text-xs shadow-2xl border border-white/20 hover:brightness-110 active:scale-95 transition-all cursor-pointer group"
        >
          <div className="relative">
            <Bot className="w-5 h-5 text-[#00B4D8] animate-pulse" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#10B981] animate-ping" />
          </div>
          <span className="tracking-wide">ReliefOps Smart Assistant</span>
        </button>
      ) : (
        <div className="w-80 sm:w-96 bg-[#17263B] text-white rounded-3xl shadow-2xl border border-white/10 overflow-hidden flex flex-col h-[520px] animate-in fade-in slide-in-from-bottom-5">
          
          {/* HEADER */}
          <div className="p-4 bg-[#0E1726] border-b border-white/10 flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#00B4D8]/20 border border-[#00B4D8]/30 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-[#00B4D8]" />
              </div>
              <div>
                <h4 className="text-xs font-heading font-extrabold text-white leading-tight">Emergency Smart Assistant</h4>
                <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-tech">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                  <span>{role} CADRE • ONLINE</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button 
                onClick={handleClearChat}
                title="New Conversation"
                className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button 
                onClick={() => setIsOpen(false)} 
                className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* CHAT / MENU CONTAINER */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 custom-scrollbar">
            
            {/* GUIDED MODE SELECTION BAR */}
            <div className="flex items-center justify-between pb-2 border-b border-white/5">
              {viewMode === "CHAT" ? (
                <button
                  onClick={() => setViewMode("MENU")}
                  className="inline-flex items-center gap-1 text-[11px] font-button font-bold text-[#00B4D8] hover:underline cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>← Show Guided Help Topics</span>
                </button>
              ) : (
                <span className="text-[11px] font-button font-extrabold uppercase tracking-wider text-slate-400">
                  Select Help Topic Category
                </span>
              )}

              {messages.length > 1 && viewMode === "MENU" && (
                <button
                  onClick={() => setViewMode("CHAT")}
                  className="text-[10px] font-button font-bold text-slate-400 hover:text-white cursor-pointer"
                >
                  View Active Chat ({messages.length}) →
                </button>
              )}
            </div>

            {/* GUIDED MENU MODE */}
            {viewMode === "MENU" && (
              <div className="space-y-3 animate-in fade-in">
                {activeCategory === null ? (
                  <div className="grid grid-cols-2 gap-2">
                    {visibleCategories.map((cat) => {
                      const Icon = cat.icon;
                      return (
                        <button
                          key={cat.id}
                          onClick={() => setActiveCategory(cat.id)}
                          className={`p-3 rounded-2xl border text-left flex flex-col justify-between space-y-2 hover:scale-[1.02] active:scale-98 transition-all cursor-pointer ${cat.color}`}
                        >
                          <div className="flex items-center justify-between">
                            <Icon className="w-4 h-4" />
                            <ChevronRight className="w-3 h-3 opacity-60" />
                          </div>
                          <span className="text-xs font-heading font-extrabold leading-tight">{cat.label}</span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="space-y-2">
                    <button
                      onClick={() => setActiveCategory(null)}
                      className="inline-flex items-center gap-1 text-xs font-button font-bold text-slate-300 hover:text-white mb-1 cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5 text-[#00B4D8]" />
                      <span>Back to All Categories</span>
                    </button>

                    <div className="p-3 rounded-2xl bg-[#0E1726] border border-white/10 space-y-2">
                      <h5 className="text-xs font-heading font-extrabold text-[#00B4D8] uppercase tracking-wider">
                        {HELP_CATEGORIES.find(c => c.id === activeCategory)?.label} Options:
                      </h5>
                      <div className="space-y-1.5 pt-1">
                        {CATEGORY_SUBMENUS[activeCategory]?.map((subOpt, idx) => (
                          <button
                            key={idx}
                            onClick={() => executeUserPrompt(subOpt, true)}
                            className="w-full text-left p-2.5 rounded-xl bg-white/5 hover:bg-[#00B4D8]/20 border border-white/5 hover:border-[#00B4D8]/40 text-xs font-body text-slate-200 hover:text-white transition-all cursor-pointer flex items-center justify-between"
                          >
                            <span>{subOpt}</span>
                            <ChevronRight className="w-3 h-3 text-[#00B4D8] shrink-0" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* CONVERSATIONAL MESSAGES STREAM */}
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === "user" ? "items-end" : "items-start"} space-y-1`}
              >
                <div
                  className={`max-w-[85%] p-3.5 rounded-2xl text-xs font-body leading-relaxed whitespace-pre-line shadow-xs ${
                    m.sender === "user"
                      ? "bg-[#00B4D8] text-[#0E1726] font-bold rounded-tr-none"
                      : "bg-[#0E1726] text-slate-200 border border-white/10 rounded-tl-none"
                  }`}
                >
                  {m.text}
                </div>
                
                <span className="text-[9px] font-tech text-slate-500 px-1">
                  {m.timestamp}
                </span>

                {/* Optional Follow-up Suggestion Chips */}
                {m.followups && m.followups.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1 max-w-[85%]">
                    {m.followups.map((chip, idx) => (
                      <button
                        key={idx}
                        onClick={() => executeUserPrompt(chip, true)}
                        className="px-2.5 py-1 rounded-full bg-[#00B4D8]/15 border border-[#00B4D8]/30 text-[#00B4D8] text-[10px] font-button font-bold hover:bg-[#00B4D8] hover:text-[#0E1726] transition-all cursor-pointer"
                      >
                        + {chip}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* TYPING INDICATOR */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="p-3 rounded-2xl bg-[#0E1726] text-[#00B4D8] text-xs font-tech border border-white/10 flex items-center gap-2 animate-pulse">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#00B4D8]" />
                  <span>Processing operational query...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* INPUT FORM */}
          <form onSubmit={handleFormSubmit} className="p-3 bg-[#0E1726] border-t border-white/10 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#00B4D8] disabled:opacity-50"
              placeholder="Ask a question or request status..."
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="p-2.5 rounded-xl bg-[#00B4D8] text-[#0E1726] font-extrabold hover:brightness-110 active:scale-95 disabled:opacity-50 transition-all cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}
    </div>
  );
};
