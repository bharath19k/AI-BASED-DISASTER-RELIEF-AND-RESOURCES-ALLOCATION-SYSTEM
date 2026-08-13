import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useLive } from "../../context/LiveContext";
import Pagination from "../../components/Pagination";
import { Building2, Package, Plus, Heart, MapPin, Truck, ShieldCheck, CheckCircle2, Loader2 } from "lucide-react";

export const NgoDashboard = () => {
  const { user } = useAuth();
  const { resources = [], shelters = [], createNewResource } = useLive();

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState(1000);
  const [unit, setUnit] = useState("Rations");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const safeResources = Array.isArray(resources) ? resources : [];
  const itemsPerPage = 4;
  const totalPages = Math.ceil(safeResources.length / itemsPerPage);
  const paginatedResources = safeResources.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleAddDonation = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setToastMsg("");

    try {
      await createNewResource({
        resourceName: name || "Emergency Food Ration Kits",
        resourceType: category || "FOOD",
        quantityAvailable: quantity,
        unit: unit || "Kits",
        warehouseLocation: `${user?.orgName || user?.name || "NGO"} Relief Depot`,
        minThreshold: 100,
        latitude: 11.25,
        longitude: 75.78
      });
      setToastMsg("Relief supplies logged to national emergency inventory!");
      setName("");
      setCategory("");
      setTimeout(() => setToastMsg(""), 3500);
    } catch (err) {
      setToastMsg("Error adding supplies: " + (err.message || "Server error"));
      setTimeout(() => setToastMsg(""), 3500);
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
              <Heart className="w-4 h-4 text-purple-400" />
              <span>HUMANITARIAN RELIEF COORDINATION HUB</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-display font-black text-white tracking-tight leading-tight">
              {user?.orgName || user?.name || "NGO Partner Relief Hub"}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 font-body leading-relaxed max-w-xl">
              Coordinate supply distribution drives, log donated relief packages, and manage NGO-sponsored temporary emergency camps.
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
            <h3 className="text-lg font-heading font-black text-[#0F172A]">Log NGO Relief Supplies</h3>
            
            <form onSubmit={handleAddDonation} className="space-y-4">
              <div>
                <label className="block text-xs font-button font-extrabold text-[#0F172A] uppercase mb-1">Supply Pack Title *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-[#E2E8F0] text-xs sm:text-sm font-body text-[#0F172A] bg-white placeholder:text-[#94A3B8] focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none transition-all"
                  placeholder="e.g. Emergency Dry Ration Kits"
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
                    <option value="FOOD">FOOD</option>
                    <option value="WATER">WATER</option>
                    <option value="MEDICINE">MEDICINE</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-button font-extrabold text-[#0F172A] uppercase mb-1">Quantity</label>
                  <input
                    type="number"
                    required
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-2xl border border-[#E2E8F0] text-xs sm:text-sm font-body text-[#0F172A] bg-white focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-full bg-[#0F172A] text-white font-button font-extrabold text-xs hover:bg-[#1E293B] transition-all cursor-pointer shadow-xs flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>Logging Donation...</span>
                  </>
                ) : (
                  <span>Log Donation to National Grid</span>
                )}
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 editorial-card p-6 sm:p-8 space-y-5 border border-[#E2E8F0]">
            <h3 className="text-lg font-heading font-black text-[#0F172A]">Active NGO Inventory Stock</h3>
            
            {safeResources.length === 0 ? (
              <p className="text-xs text-[#64748B] font-body py-2">No active inventory supplies recorded yet.</p>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {paginatedResources.map((r) => {
                    const resCat = r.resourceType || r.category || "GENERAL";
                    const resName = r.resourceName || r.name || "Relief Supply";
                    const resLoc = r.warehouseLocation || r.locationName || "Relief Depot";
                    const qtyVal = r.quantityAvailable ?? r.quantity ?? 0;
                    const unitStr = r.unit || "Units";

                    return (
                      <div key={r.id || Math.random()} className="p-4 rounded-2xl bg-[#F8FAF9] border border-[#E2E8F0] space-y-2">
                        <span className="text-[10px] font-button font-extrabold text-[#0D9488] uppercase">{resCat}</span>
                        <h4 className="text-sm font-heading font-black text-[#0F172A]">{resName}</h4>
                        <p className="text-xs text-[#64748B] font-body">{resLoc}</p>
                        <span className="text-xs font-number font-black text-[#0F172A] block">{Number(qtyVal).toLocaleString()} {unitStr}</span>
                      </div>
                    );
                  })}
                </div>

                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
