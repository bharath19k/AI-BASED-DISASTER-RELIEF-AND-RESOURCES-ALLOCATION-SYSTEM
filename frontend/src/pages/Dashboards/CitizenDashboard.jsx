import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useLive } from "../../context/LiveContext";
import { 
  ShieldAlert, 
  MapPin, 
  PhoneCall, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Navigation, 
  Building2,
  Send,
  Loader2
} from "lucide-react";

export const CitizenDashboard = () => {
  const { user } = useAuth();
  const { requests = [], shelters = [], raiseEmergencyRequest } = useLive();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [severity, setSeverity] = useState("");
  const [description, setDescription] = useState("");
  const [peopleCount, setPeopleCount] = useState(2);
  const [address, setAddress] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const myRequests = (requests || []).filter((r) => r.citizenName === user?.name || r.citizenId === user?.id);

  const handleSubmitRequest = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSuccessMsg("");

    try {
      await raiseEmergencyRequest({
        citizenId: user?.id || "usr-citizen",
        citizenName: user?.name || "Citizen",
        phone: user?.phone || "+91 95544 33221",
        title: title || "Disaster Emergency Request",
        category: category || "EVACUATION",
        severity: severity || "HIGH",
        description,
        peopleCount,
        address: address || "Mundakkai Village, Wayanad, Kerala",
        lat: 11.62,
        lng: 76.09
      });
      setSuccessMsg("Emergency SOS Broadcast successfully dispatched to nearest Rescue Command!");
      setTitle("");
      setDescription("");
      setAddress("");
      setCategory("");
      setSeverity("");
    } catch (err) {
      alert("Failed to send SOS: " + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-mixture-canvas py-8 px-4 sm:px-6 lg:px-8 font-body text-[#0F172A]">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Disaster Photography Background Overlay Hero Banner Card */}
        <div className="bg-disaster-overlay-dark text-white rounded-3xl p-8 sm:p-10 border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
          <div className="space-y-3 max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-button font-extrabold text-white">
              <ShieldAlert className="w-4 h-4 text-red-400" />
              <span>CITIZEN COMMUNITY SAFETY CENTER</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-display font-black text-white tracking-tight leading-tight">
              Welcome, {user?.name || "Citizen"}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 font-body leading-relaxed max-w-xl">
              Report disaster incidents in your sector, track live rescue team dispatch status, and locate nearest open government relief camps.
            </p>
          </div>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column: Quick Raise SOS Form */}
          <div className="lg:col-span-5 editorial-card p-6 sm:p-8 space-y-6 border border-[#E2E8F0]">
            <div className="border-b border-[#E2E8F0] pb-4">
              <span className="text-xs font-button font-extrabold text-[#DC2626] uppercase tracking-wider">INSTANT DISPATCH</span>
              <h2 className="text-xl font-heading font-extrabold text-[#0F172A]">Raise Emergency SOS</h2>
            </div>

            {successMsg && (
              <div className="p-4 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] text-xs font-button font-extrabold flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmitRequest} className="space-y-4">
              <div>
                <label className="block text-xs font-button font-extrabold text-[#0F172A] uppercase mb-1">Incident Headline *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-[#E2E8F0] text-xs sm:text-sm font-body text-[#0F172A] bg-white placeholder:text-[#94A3B8] focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none transition-all"
                  placeholder="e.g. Trapped by floodwaters near riverbank"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-button font-extrabold text-[#0F172A] uppercase mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl border border-[#E2E8F0] text-xs sm:text-sm font-body text-[#0F172A] bg-white focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none cursor-pointer"
                  >
                    <option value="">Select Category</option>
                    <option value="EVACUATION">EVACUATION</option>
                    <option value="MEDICAL">MEDICAL</option>
                    <option value="FOOD_WATER">FOOD & WATER</option>
                    <option value="RESCUE">RESCUE</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-button font-extrabold text-[#0F172A] uppercase mb-1">Urgency Level</label>
                  <select
                    value={severity}
                    onChange={(e) => setSeverity(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl border border-[#E2E8F0] text-xs sm:text-sm font-button font-extrabold text-[#0F172A] bg-white focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none cursor-pointer"
                  >
                    <option value="">Select Urgency Level</option>
                    <option value="CRITICAL">CRITICAL</option>
                    <option value="HIGH">HIGH</option>
                    <option value="MEDIUM">MEDIUM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-button font-extrabold text-[#0F172A] uppercase mb-1">Location Address</label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="e.g. Mundakkai Village, Wayanad, Kerala"
                  className="w-full px-4 py-3 rounded-2xl border border-[#E2E8F0] text-xs sm:text-sm font-body text-[#0F172A] bg-white placeholder:text-[#94A3B8] focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-button font-extrabold text-[#0F172A] uppercase mb-1">Detailed Description</label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-[#E2E8F0] text-xs sm:text-sm font-body text-[#0F172A] bg-white placeholder:text-[#94A3B8] focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none transition-all"
                  placeholder="Describe your situation..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-full bg-[#DC2626] text-white font-button font-extrabold text-sm shadow-md hover:bg-[#B91C1C] hover:scale-[1.01] active:scale-98 transition-all flex items-center justify-center gap-2.5 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin text-white" />
                    <span>Broadcasting SOS...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5 text-white" />
                    <span>Broadcast Immediate SOS Distress Signal</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Column: Active Requests & Nearest Shelters */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="editorial-card p-6 sm:p-8 space-y-5 border border-[#E2E8F0]">
              <h3 className="text-lg font-heading font-black text-[#0F172A]">My Active SOS Calls</h3>
              
              {myRequests.length === 0 ? (
                <p className="text-xs text-[#64748B] font-body py-2">No active distress requests reported by you.</p>
              ) : (
                <div className="space-y-3">
                  {myRequests.map((r) => (
                    <div key={r.id} className="p-4 rounded-2xl bg-[#F8FAF9] border border-[#E2E8F0] space-y-2">
                      <div className="flex items-center justify-between">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-button font-extrabold uppercase border ${
                          r.severity === "CRITICAL" ? "bg-[#DC2626]/10 text-[#DC2626] border-[#DC2626]/20" : "bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/20"
                        }`}>
                          {r.severity} • {r.category}
                        </span>
                        <span className="text-xs font-button font-extrabold text-[#0D9488]">{r.status}</span>
                      </div>
                      <h4 className="text-sm font-heading font-extrabold text-[#0F172A]">{r.title}</h4>
                      <p className="text-xs text-[#64748B] font-body">{r.address}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="editorial-card p-6 sm:p-8 space-y-5 border border-[#E2E8F0]">
              <h3 className="text-lg font-heading font-black text-[#0F172A]">Nearest Open Relief Camps</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(shelters || []).slice(0, 4).map((s) => (
                  <div key={s.id} className="p-4 rounded-2xl bg-[#F8FAF9] border border-[#E2E8F0] space-y-2 hover-lift">
                    <span className="text-[10px] font-button font-extrabold text-[#059669] uppercase">Relief Camp</span>
                    <h4 className="text-sm font-heading font-extrabold text-[#0F172A]">{s.shelterName || s.name || "Relief Camp"}</h4>
                    <p className="text-xs text-[#64748B] font-body truncate">{s.location || s.address}</p>
                    <div className="text-xs font-button font-extrabold text-[#0F172A]">
                      Occupancy: <span className="font-number">{s.occupied ?? s.currentOccupancy ?? 0} / {s.capacity}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
