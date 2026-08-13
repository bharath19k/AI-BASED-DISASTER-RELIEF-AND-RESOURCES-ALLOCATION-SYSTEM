import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useLive } from "../../context/LiveContext";
import Pagination from "../../components/Pagination";
import { ShieldCheck, MapPin, AlertTriangle, Plus, CheckCircle2, Loader2 } from "lucide-react";

export const FieldOfficerDashboard = () => {
  const { user } = useAuth();
  const { disasters = [], createNewDisaster } = useLive();

  const [title, setTitle] = useState("");
  const [type, setType] = useState("");
  const [severity, setSeverity] = useState("");
  const [locationName, setLocationName] = useState("");
  const [state, setState] = useState("Kerala");
  const [affectedPopulation, setAffectedPopulation] = useState(1200);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const safeDisasters = disasters || [];
  const itemsPerPage = 4;
  const totalPages = Math.ceil(safeDisasters.length / itemsPerPage);
  const paginatedDisasters = safeDisasters.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleDeclareDisaster = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setToastMsg("");

    try {
      await createNewDisaster({
        title: title || "Major Landslide Incident",
        type: type || "LANDSLIDE",
        severity: severity || "HIGH",
        locationName: locationName || "Meppadi Sector 3, Wayanad",
        state,
        affectedPopulation,
        lat: 11.605,
        lng: 76.083,
        status: "ACTIVE",
        aiSeverityScore: severity === "CRITICAL" ? 92 : 78
      });
      setToastMsg("Disaster Zone Incident officialized and broadcast to Command Grid!");
      setTitle("");
      setLocationName("");
      setType("");
      setSeverity("");
      setTimeout(() => setToastMsg(""), 4000);
    } catch (err) {
      setToastMsg("Error declaring incident: " + (err.message || "Server error"));
      setTimeout(() => setToastMsg(""), 4000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-mixture-canvas py-8 px-4 sm:px-6 lg:px-8 font-body text-[#0F172A]">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Disaster Photography Background Overlay Hero Banner Card */}
        <div className="bg-disaster-overlay-alert text-white rounded-3xl p-8 sm:p-10 border border-red-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
          <div className="space-y-3 max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-button font-extrabold text-white">
              <ShieldCheck className="w-4 h-4 text-red-400" />
              <span>DISTRICT EMERGENCY COMMAND CENTER</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-display font-black text-white tracking-tight leading-tight">
              Field Officer Command • {user?.name || "Officer"}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 font-body leading-relaxed max-w-xl">
              Validate ground reports, declare disaster zones, and coordinate district emergency operations.
            </p>
          </div>
        </div>

        {/* Non-blocking Toast Banner */}
        {toastMsg && (
          <div className="p-4 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] text-xs font-button font-extrabold flex items-center gap-2.5 shadow-xs animate-in fade-in">
            <CheckCircle2 className="w-4.5 h-4.5 shrink-0 text-[#059669]" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          <div className="lg:col-span-5 editorial-card p-6 sm:p-8 space-y-6 border border-[#E2E8F0]">
            <h3 className="text-lg font-heading font-black text-[#0F172A]">Officialize Disaster Incident</h3>
            
            <form onSubmit={handleDeclareDisaster} className="space-y-4">
              <div>
                <label className="block text-xs font-button font-extrabold text-[#0F172A] uppercase mb-1">Disaster Title *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-[#E2E8F0] text-xs sm:text-sm font-body text-[#0F172A] bg-white placeholder:text-[#94A3B8] focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none transition-all"
                  placeholder="e.g. Major Landslide at Chooralmala Sector"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-button font-extrabold text-[#0F172A] uppercase mb-1">Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl border border-[#E2E8F0] text-xs sm:text-sm font-body text-[#0F172A] bg-white focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none cursor-pointer"
                  >
                    <option value="">Select Type</option>
                    <option value="LANDSLIDE">LANDSLIDE</option>
                    <option value="FLOOD">FLOOD</option>
                    <option value="CYCLONE">CYCLONE</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-button font-extrabold text-[#0F172A] uppercase mb-1">Severity</label>
                  <select
                    value={severity}
                    onChange={(e) => setSeverity(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl border border-[#E2E8F0] text-xs sm:text-sm font-button font-extrabold text-[#0F172A] bg-white focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none cursor-pointer"
                  >
                    <option value="">Select Severity</option>
                    <option value="CRITICAL">CRITICAL</option>
                    <option value="HIGH">HIGH</option>
                    <option value="MEDIUM">MEDIUM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-button font-extrabold text-[#0F172A] uppercase mb-1">Location Name</label>
                <input
                  type="text"
                  required
                  value={locationName}
                  onChange={(e) => setLocationName(e.target.value)}
                  placeholder="e.g. Meppadi Sector 3, Wayanad"
                  className="w-full px-4 py-3 rounded-2xl border border-[#E2E8F0] text-xs sm:text-sm font-body text-[#0F172A] bg-white placeholder:text-[#94A3B8] focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none transition-all"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-full bg-[#DC2626] text-white font-button font-extrabold text-xs hover:bg-[#B91C1C] transition-all cursor-pointer shadow-md flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 text-white animate-spin" />
                    <span>Broadcasting Declaration...</span>
                  </>
                ) : (
                  <span>Broadcast Official Disaster Declaration</span>
                )}
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 editorial-card p-6 sm:p-8 space-y-5 border border-[#E2E8F0]">
            <h3 className="text-lg font-heading font-black text-[#0F172A]">Active Disasters Registry</h3>
            <div className="space-y-3">
              {paginatedDisasters.map((d) => (
                <div key={d.id} className="p-4 rounded-2xl bg-[#F8FAF9] border border-[#E2E8F0] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full text-[10px] font-button font-extrabold uppercase bg-[#DC2626]/10 text-[#DC2626] border border-[#DC2626]/20">
                      {d.severity} • {d.type}
                    </span>
                    <span className="text-xs font-tech text-[#64748B] font-bold">Score: {d.aiSeverityScore}/100</span>
                  </div>
                  <h4 className="text-sm font-heading font-black text-[#0F172A]">{d.title}</h4>
                  <p className="text-xs text-[#64748B] font-body">{d.locationName}, {d.state}</p>
                </div>
              ))}
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>

        </div>

      </div>
    </div>
  );
};
