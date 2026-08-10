import React from "react";
import { useNavigate } from "react-router-dom";
import { useLive } from "../context/LiveContext";
import { DisasterMap } from "../components/Map/DisasterMap";
import { 
  ShieldAlert, 
  MapPin, 
  ArrowRight, 
  Activity, 
  Radio,
  Sparkles,
  Heart,
  Package,
  Building2,
  Users,
  Shield,
  Bell,
  CheckCircle2,
  Flame
} from "lucide-react";

export const LandingPage = () => {
  const { 
    disasters = [], 
    requests = [], 
    resources = [], 
    shelters = [], 
    stats, 
    syncExternalDisasters 
  } = useLive();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-mixture-canvas font-body text-[#0F172A] selection:bg-[#0D9488]/20">
      
      {/* 1. EMERGENCY RED ALERT TICKER */}
      <div className="bg-[#DC2626] text-white py-2 px-4 shadow-sm flex items-center justify-between text-xs font-button font-extrabold">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <span className="px-2 py-0.5 rounded-full bg-white text-[#DC2626] font-black uppercase text-[10px] animate-pulse">
              RED ALERT
            </span>
            <p className="truncate text-white/95 text-xs">
              <strong>NDMA DIRECTIVE:</strong> High Rainfall & Landslide Warning Active in Wayanad & Brahmaputra Basin. Emergency Dispatch 24x7.
            </p>
          </div>
          <button
            onClick={() => syncExternalDisasters()}
            className="hidden sm:inline-flex items-center gap-1.5 text-xs text-white hover:underline font-bold whitespace-nowrap cursor-pointer"
          >
            <Radio className="w-3.5 h-3.5 animate-pulse text-white" />
            <span>Sync Live Telemetry</span>
          </button>
        </div>
      </div>

      {/* 2. HERO SECTION — SMARTEr DISASTER RELIEF THROUGH DATA. AI. HUMANITY */}
      <section className="pt-10 pb-16 lg:pt-16 lg:pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E6F4F1] border border-[#B2E2D8] text-[#0D9488] text-xs font-button font-extrabold">
              <Sparkles className="w-3.5 h-3.5 text-[#0D9488]" />
              <span className="uppercase tracking-wider text-[11px]">AI-POWERED DISASTER RESPONSE HUB</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-black text-[#0F172A] leading-[1.05] tracking-tight">
              Smarter Disaster Relief <br />
              <span className="text-[#0D9488]">Through Data. AI.</span> <br />
              Humanity.
            </h1>

            <p className="text-base sm:text-lg text-[#475569] font-body max-w-xl leading-relaxed">
              Connecting Communities, NGOs, Volunteers and Authorities to respond faster, save more lives and rebuild better.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <button
                onClick={() => navigate("/requests?action=new")}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#0D9488] text-white font-button font-extrabold text-xs shadow-md shadow-[#0D9488]/20 hover:bg-[#0F766E] active:scale-98 transition-all flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <Heart className="w-4.5 h-4.5 text-white" />
                <span>REQUEST HELP</span>
              </button>

              <button
                onClick={() => navigate("/map")}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-[#0F172A] border border-[#E2E8F0] font-button font-extrabold text-xs shadow-2xs hover:border-[#0D9488] hover:bg-[#F8FAF9] transition-all flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <span>EXPLORE & JOIN</span>
                <ArrowRight className="w-4 h-4 text-[#0D9488]" />
              </button>
            </div>

            {/* Live Alerts Sub-Banner */}
            <div className="pt-4">
              <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#E6F4F1] flex items-center justify-center text-[#0D9488] shrink-0">
                    <Bell className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#0F172A]">LIVE ALERTS</span>
                      <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#059669] text-[10px] font-extrabold">Active</span>
                    </div>
                    <p className="text-xs text-[#64748B] font-body mt-0.5">Heavy rainfall warning in Tamil Nadu districts. Stay alert & stay safe.</p>
                  </div>
                </div>
                <button 
                  onClick={() => navigate("/requests")}
                  className="text-xs font-bold text-[#0D9488] hover:underline whitespace-nowrap cursor-pointer hidden sm:block"
                >
                  View All Alerts &rsaquo;
                </button>
              </div>
            </div>

          </div>

          {/* Right Column: Live Disaster Overview Card (Exact Screenshot Match) */}
          <div className="lg:col-span-5">
            <div className="editorial-card p-6 space-y-4 shadow-xl border border-[#E2E8F0]">
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-[#64748B]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#DC2626] animate-ping" />
                  <span className="uppercase tracking-wider text-[11px]">LIVE DISASTER OVERVIEW</span>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#E6F4F1] text-[#0D9488] text-[11px] font-extrabold uppercase">
                  AI MONITORING
                </span>
              </div>

              <div className="relative rounded-2xl overflow-hidden shadow-inner group">
                <img 
                  src="https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=1200&q=80" 
                  alt="Live Disaster Operation" 
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-white/95 backdrop-blur-md border border-white/40 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#E6F4F1] text-[#0D9488] flex items-center justify-center shrink-0">
                      <ShieldAlert className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#0F172A]">Active Response #RO-2026-1058</h4>
                      <p className="text-[11px] text-[#64748B]">Flood Relief Operation in Wayanad, Kerala</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#FEF3C7] text-[#D97706] text-[10px] font-black uppercase">
                    IN PROGRESS
                  </span>
                </div>
              </div>

              {/* 3 Response Summary Metrics */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#E2E8F0] text-center">
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#64748B] block">RESPONSE TIME</span>
                  <span className="text-lg font-black text-[#0D9488]">12 mins</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#64748B] block">LIVES IMPACTED</span>
                  <span className="text-lg font-black text-[#D97706]">2,845</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#64748B] block">RESOURCES DEPLOYED</span>
                  <span className="text-lg font-black text-[#0284C7]">156 Units</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 3. HOW RELIEFOPS WORKS (4-STEP AUTOMATED PIPELINE) */}
      <section className="py-16 bg-white border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E6F4F1] text-[#0D9488] text-xs font-extrabold uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI-POWERED WORKFLOW</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-[#0F172A] tracking-tight">
              How RELIEFOPS Works
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B]">
              4-step automated pipeline connecting emergency victims with field officers and supply depots.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="editorial-card p-6 space-y-4 hover-lift">
              <span className="w-8 h-8 rounded-full bg-[#E6F4F1] text-[#0D9488] font-black text-xs flex items-center justify-center">01</span>
              <h3 className="text-base font-bold text-[#0F172A]">Submit SOS / Alert</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Citizens or field officers report disaster emergencies with live GPS location & severity inputs.
              </p>
            </div>

            <div className="editorial-card p-6 space-y-4 hover-lift">
              <span className="w-8 h-8 rounded-full bg-[#E6F4F1] text-[#0D9488] font-black text-xs flex items-center justify-center">02</span>
              <h3 className="text-base font-bold text-[#0F172A]">AI Risk Scoring</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                FastAPI AI engine computes precipitation, terrain slope & population density to assign severity scores.
              </p>
            </div>

            <div className="editorial-card p-6 space-y-4 hover-lift">
              <span className="w-8 h-8 rounded-full bg-[#E6F4F1] text-[#0D9488] font-black text-xs flex items-center justify-center">03</span>
              <h3 className="text-base font-bold text-[#0F172A]">Resource Matching</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Spring Boot microservices match nearest depots, shelters, and available stock inventory.
              </p>
            </div>

            <div className="editorial-card p-6 space-y-4 hover-lift">
              <span className="w-8 h-8 rounded-full bg-[#E6F4F1] text-[#0D9488] font-black text-xs flex items-center justify-center">04</span>
              <h3 className="text-base font-bold text-[#0F172A]">Dispatch & Relief</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                NDRF officers & volunteer cadres execute ground dispatching and update resolution status.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 4. RESOURCE DEPOTS & STOCKS SECTION */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0D9488] uppercase mb-1">
              <Package className="w-3.5 h-3.5" />
              <span>LIVE INVENTORY DEPOTS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-[#0F172A] tracking-tight">
              Resource Depots & Stocks
            </h2>
            <p className="text-xs text-[#64748B] font-body mt-1">
              Real-time monitoring of food kits, medical supplies, water packs, and emergency equipment.
            </p>
          </div>

          <button
            onClick={() => navigate("/resources")}
            className="px-6 py-3 rounded-full bg-[#0D9488] text-white font-button font-extrabold text-xs hover:bg-[#0F766E] shadow-sm transition-all flex items-center gap-2 cursor-pointer w-fit"
          >
            <span>Explore Resource Hub</span>
            <ArrowRight className="w-4 h-4 text-white" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="editorial-card p-6 flex items-start gap-4 hover-lift">
            <div className="w-10 h-10 rounded-2xl bg-[#FEF3C7] text-[#D97706] flex items-center justify-center shrink-0">
              <Package className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-[#0F172A]">Food & Ration Rations</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                18,400+ Ready Meals & Dry Rations in State Depots.
              </p>
            </div>
          </div>

          <div className="editorial-card p-6 flex items-start gap-4 hover-lift">
            <div className="w-10 h-10 rounded-2xl bg-[#FEE2E2] text-[#DC2626] flex items-center justify-center shrink-0">
              <Heart className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-[#0F172A]">Medical Kits & Trauma</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                4,200+ Trauma Kits & Essential First Aid Supplies.
              </p>
            </div>
          </div>

          <div className="editorial-card p-6 flex items-start gap-4 hover-lift">
            <div className="w-10 h-10 rounded-2xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-[#0F172A]">Emergency Relief Camps</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Active Shelters with verified capacity across India.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 5. TRUSTED RELIEF PARTNERS SECTION */}
      <section className="pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="editorial-card p-8 text-center space-y-6 bg-white border border-[#E2E8F0]">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F3E8FF] text-[#9333EA] text-xs font-extrabold uppercase">
            <Shield className="w-3.5 h-3.5" />
            <span>NATIONAL ALLIANCES</span>
          </div>
          <h3 className="text-2xl font-display font-black text-[#0F172A]">Trusted Relief Partners</h3>
          <p className="text-xs text-[#64748B] max-w-xl mx-auto">
            Collaborating with government agencies, international NGOs, and ground humanitarian organizations.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
            <div className="p-3.5 rounded-2xl bg-[#F8FAF9] border border-[#E2E8F0] flex items-center justify-center gap-2 text-xs font-bold text-[#0F172A]">
              <CheckCircle2 className="w-4 h-4 text-[#0D9488]" />
              <span>NDMA India</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#F8FAF9] border border-[#E2E8F0] flex items-center justify-center gap-2 text-xs font-bold text-[#0F172A]">
              <CheckCircle2 className="w-4 h-4 text-[#9333EA]" />
              <span>Indian Red Cross</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#F8FAF9] border border-[#E2E8F0] flex items-center justify-center gap-2 text-xs font-bold text-[#0F172A]">
              <CheckCircle2 className="w-4 h-4 text-[#0284C7]" />
              <span>NDRF Battalions</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#F8FAF9] border border-[#E2E8F0] flex items-center justify-center gap-2 text-xs font-bold text-[#0F172A]">
              <CheckCircle2 className="w-4 h-4 text-[#D97706]" />
              <span>State Control Rooms</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. REAL GEOSPATIAL COMMAND MAP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
          <div>
            <span className="text-xs font-bold uppercase text-[#0D9488]">LIVE GIS GRID</span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-[#0F172A] mt-1">
              Live Geospatial Command Map
            </h2>
            <p className="text-xs text-[#64748B] font-body mt-1">
              Real OpenStreetMap tiles with live disaster zones, relief camp occupancy, and SOS GPS coordinates.
            </p>
          </div>

          <button
            onClick={() => navigate("/map")}
            className="px-6 py-3 rounded-full bg-[#0F172A] text-white font-button font-extrabold text-xs hover:bg-[#1E293B] shadow-sm transition-all flex items-center gap-2 cursor-pointer w-fit"
          >
            <span>Expand Command Map</span>
            <ArrowRight className="w-4 h-4 text-[#0D9488]" />
          </button>
        </div>

        <div className="editorial-card p-3 shadow-xl h-[560px]">
          <DisasterMap
            disasters={disasters}
            shelters={shelters}
            requests={requests}
            resources={resources}
            center={[11.605, 76.083]}
            zoom={9}
          />
        </div>
      </section>

    </div>
  );
};
