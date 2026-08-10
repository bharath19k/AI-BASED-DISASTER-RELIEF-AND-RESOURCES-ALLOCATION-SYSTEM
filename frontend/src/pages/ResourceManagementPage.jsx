import React, { useState } from "react";
import { useLive } from "../context/LiveContext";
import { useAuth } from "../context/AuthContext";
import { PERMISSIONS } from "../config/permissions";
import { 
  Package, 
  Truck, 
  AlertTriangle, 
  Plus, 
  Search, 
  Building2, 
  CheckCircle2, 
  BarChart2,
  Sparkles,
  ShieldAlert,
  X,
  Heart,
  Loader2
} from "lucide-react";

export const ResourceManagementPage = () => {
  const { resources = [], dispatchResource, createNewResource, dispatchedMap = {} } = useLive();
  const { hasPermission } = useAuth();

  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);

  // Form State
  const [name, setName] = useState("");
  const [category, setCategory] = useState("MEDICINE");
  const [quantity, setQuantity] = useState(500);
  const [unit, setUnit] = useState("Packs");
  const [locationName, setLocationName] = useState("");
  
  // Interactive Button Feedback States
  const [dispatchStatus, setDispatchStatus] = useState({}); // { [resId]: 'loading' | 'success' | 'error' }
  const [addStatus, setAddStatus] = useState(null); // null | 'loading' | 'success' | 'error'
  const [statusMessage, setStatusMessage] = useState("");

  const filteredResources = (resources || []).filter((r) => {
    const resCat = String(r.resourceType || r.category || "OTHER").toUpperCase();
    const resName = String(r.resourceName || r.name || "");
    const resLoc = String(r.warehouseLocation || r.locationName || "");

    const matchesCat = categoryFilter === "ALL" || resCat.includes(categoryFilter);
    const matchesSearch = 
      resName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resLoc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleDispatch = async (resId) => {
    if (dispatchStatus[resId] === 'loading') return;
    
    setDispatchStatus(prev => ({ ...prev, [resId]: 'loading' }));
    try {
      await dispatchResource(resId, 50);
      setDispatchStatus(prev => ({ ...prev, [resId]: 'success' }));
      setStatusMessage("50 units dispatched successfully from stock inventory.");
    } catch (err) {
      setDispatchStatus(prev => ({ ...prev, [resId]: 'error' }));
      setStatusMessage("Dispatch failed: " + (err.message || "Server error"));
      setTimeout(() => setDispatchStatus(prev => ({ ...prev, [resId]: null })), 3500);
    }
  };

  const handleAddResource = async (e) => {
    e.preventDefault();
    setAddStatus('loading');
    try {
      await createNewResource({
        resourceName: name || "Emergency Medical Kits",
        resourceType: category || "MEDICINE",
        quantityAvailable: quantity,
        unit: unit || "Kits",
        warehouseLocation: locationName || "Central Warehouse Wayanad",
        status: "AVAILABLE"
      });
      setAddStatus('success');
      setStatusMessage("New inventory stock successfully logged to national supply grid.");
      setTimeout(() => {
        setShowAddModal(false);
        setAddStatus(null);
        setName("");
        setLocationName("");
        setCategory("MEDICINE");
      }, 1000);
    } catch (err) {
      setAddStatus('error');
      setStatusMessage("Error adding stock: " + (err.message || "Server error"));
      setTimeout(() => setAddStatus(null), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-mixture-canvas py-8 px-4 sm:px-6 lg:px-8 font-body text-[#0F172A]">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Disaster Hero Banner Card matching Screenshot Design System */}
        <div className="bg-disaster-overlay-dark text-white rounded-3xl p-8 sm:p-10 border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
          <div className="space-y-3 max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-button font-extrabold text-white">
              <Package className="w-4 h-4 text-[#0D9488]" />
              <span>LIVE INVENTORY DEPOTS • NATIONAL LOGISTICS GRID</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-display font-black text-white tracking-tight leading-tight">
              Resource Depots & Stocks
            </h1>
            <p className="text-sm sm:text-base text-slate-200 font-body leading-relaxed max-w-xl">
              Real-time monitoring of food kits, medical supplies, water packs, and emergency equipment.
            </p>
          </div>

          {hasPermission(PERMISSIONS.RESOURCES_MANAGE) && (
            <button
              onClick={() => setShowAddModal(true)}
              className="px-6 py-3.5 rounded-full bg-[#0D9488] text-white font-button font-extrabold text-xs sm:text-sm shadow-md hover:bg-[#0F766E] hover:scale-[1.02] active:scale-98 transition-all flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap relative z-10"
            >
              <Plus className="w-5 h-5" />
              <span>+ Add New Stock Inventory</span>
            </button>
          )}
        </div>

        {/* Status Toast Banner */}
        {statusMessage && (
          <div className="p-4 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] text-xs font-button font-extrabold flex items-center gap-2.5 shadow-xs animate-in fade-in">
            <CheckCircle2 className="w-4.5 h-4.5 shrink-0 text-[#059669]" />
            <span>{statusMessage}</span>
          </div>
        )}

        {/* Search & Filter Bar */}
        <div className="editorial-card p-4 flex flex-col sm:flex-row items-center justify-between gap-4 border border-[#E2E8F0] shadow-2xs">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 absolute left-4 top-3.5 text-[#64748B]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 rounded-full border border-[#E2E8F0] text-xs sm:text-sm font-body text-[#0F172A] bg-white placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] transition-all"
              placeholder="Search stock inventory by item or warehouse..."
            />
          </div>

          <div className="flex items-center p-1.5 rounded-full bg-[#F4F8F6] border border-[#E2E8F0] w-full sm:w-auto overflow-x-auto gap-1">
            {["ALL", "FOOD", "WATER", "MEDICINE", "SHELTER", "CLOTHES", "RESCUE_EQUIPMENT"].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-button font-extrabold transition-all cursor-pointer whitespace-nowrap ${
                  categoryFilter === cat
                    ? "bg-[#0D9488] text-white shadow-2xs"
                    : "text-[#64748B] hover:text-[#0F172A] hover:bg-white/60"
                }`}
              >
                {cat.replace("_", " ")}
              </button>
            ))}
          </div>
        </div>

        {/* Resources Grid matching Screenshot Cards */}
        {filteredResources.length === 0 ? (
          <div className="editorial-card p-12 text-center space-y-3 border border-[#E2E8F0]">
            <Package className="w-12 h-12 text-[#94A3B8] mx-auto" />
            <h3 className="text-lg font-heading font-extrabold text-[#0F172A]">No Resource Supplies Found</h3>
            <p className="text-xs text-[#64748B] max-w-sm mx-auto">There are currently no inventory stocks matching your filter selection.</p>
            {hasPermission(PERMISSIONS.RESOURCES_MANAGE) && (
              <button
                onClick={() => setShowAddModal(true)}
                className="mt-2 px-6 py-2.5 rounded-full bg-[#0D9488] text-white font-button font-extrabold text-xs shadow-xs hover:bg-[#0F766E] transition-all cursor-pointer"
              >
                + Add New Stock Inventory
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map((res) => {
              const resName = res.resourceName || res.name || "Supply Stock";
              const resType = res.resourceType || res.category || "GENERAL";
              const qty = res.quantityAvailable ?? res.quantity ?? 0;
              const location = res.warehouseLocation || res.locationName || "Central Warehouse";
              const unitStr = res.unit || "Units";
              const isLoadingState = dispatchStatus[res.id] === 'loading';
              const isDispatched = Boolean(dispatchedMap[res.id] || dispatchStatus[res.id] === 'success');

              return (
                <div key={res.id} className="editorial-card p-6 flex flex-col justify-between space-y-4 hover-lift border border-[#E2E8F0]">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full text-[10px] font-button font-extrabold uppercase bg-[#E6F4F1] text-[#0D9488] border border-[#B2E2D8]">
                        {resType}
                      </span>
                      <span className="text-xs font-tech text-[#64748B] font-bold">WH-#{res.id}</span>
                    </div>

                    <h3 className="text-base font-heading font-black text-[#0F172A]">{resName}</h3>
                    <p className="text-xs text-[#64748B] font-body">Depot: {location}</p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-[#F1F5F9]">
                    <div className="flex justify-between text-xs font-button font-extrabold text-[#0F172A]">
                      <span>Stock Quantity:</span>
                      <span className="font-number text-sm font-black text-[#0F172A]">{Number(qty).toLocaleString()} {unitStr}</span>
                    </div>
                    
                    <div className="w-full bg-[#F4F8F6] h-2.5 rounded-full overflow-hidden border border-[#E2E8F0]">
                      <div 
                        className={`h-full ${qty < 100 ? "bg-[#DC2626]" : "bg-[#0D9488]"}`}
                        style={{ width: `${Math.min(100, (qty / 5000) * 100)}%` }}
                      />
                    </div>
                  </div>

                  <button
                    onClick={() => handleDispatch(res.id)}
                    disabled={isLoadingState || qty <= 0}
                    className={`w-full py-3 rounded-full text-white font-button font-extrabold text-xs transition-all cursor-pointer flex items-center justify-center gap-2 shadow-xs ${
                      isDispatched 
                        ? "bg-[#059669] hover:bg-[#047857]" 
                        : isLoadingState
                        ? "bg-[#0F172A]/70 cursor-wait"
                        : "bg-[#0F172A] hover:bg-[#1E293B]"
                    }`}
                  >
                    {isLoadingState ? (
                      <>
                        <Loader2 className="w-4 h-4 text-white animate-spin" />
                        <span>Dispatching Supply...</span>
                      </>
                    ) : isDispatched ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-white" />
                        <span>✓ Dispatched 50 Units</span>
                      </>
                    ) : (
                      <>
                        <Truck className="w-4 h-4 text-[#0D9488]" />
                        <span>Dispatch Emergency Supply</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* ADD RESOURCE MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-[#E2E8F0] relative">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
              <div className="flex items-center gap-2.5">
                <Package className="w-6 h-6 text-[#0D9488]" />
                <h3 className="text-lg font-heading font-extrabold text-[#0F172A]">Add New Stock Inventory</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1.5 text-[#64748B] hover:text-[#0F172A] hover:bg-[#F4F8F6] rounded-full transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddResource} className="space-y-4">
              <div>
                <label className="block text-xs font-button font-extrabold text-[#0F172A] uppercase mb-1">Stock Item Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. First Aid & Trauma Kits"
                  className="w-full px-4 py-3 rounded-2xl border border-[#E2E8F0] text-xs sm:text-sm font-body text-[#0F172A] bg-white placeholder:text-[#94A3B8] focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none transition-all"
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
                    <option value="MEDICINE">MEDICINE</option>
                    <option value="FOOD">FOOD</option>
                    <option value="WATER">WATER</option>
                    <option value="SHELTER">SHELTER</option>
                    <option value="CLOTHES">CLOTHES</option>
                    <option value="RESCUE_EQUIPMENT">RESCUE EQUIPMENT</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-button font-extrabold text-[#0F172A] uppercase mb-1">Initial Quantity</label>
                  <input
                    type="number"
                    min={1}
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    className="w-full px-4 py-3 rounded-2xl border border-[#E2E8F0] text-xs sm:text-sm font-body text-[#0F172A] bg-white focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-button font-extrabold text-[#0F172A] uppercase mb-1">Measurement Unit</label>
                  <input
                    type="text"
                    required
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    placeholder="e.g. Kits, Packs, Liters"
                    className="w-full px-4 py-3 rounded-2xl border border-[#E2E8F0] text-xs sm:text-sm font-body text-[#0F172A] bg-white placeholder:text-[#94A3B8] focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-button font-extrabold text-[#0F172A] uppercase mb-1">Warehouse Depot</label>
                  <input
                    type="text"
                    required
                    value={locationName}
                    onChange={(e) => setLocationName(e.target.value)}
                    placeholder="e.g. Wayanad Central Stockyard"
                    className="w-full px-4 py-3 rounded-2xl border border-[#E2E8F0] text-xs sm:text-sm font-body text-[#0F172A] bg-white placeholder:text-[#94A3B8] focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-5 py-2.5 rounded-full border border-[#E2E8F0] text-[#64748B] font-button font-extrabold text-xs hover:bg-[#F4F8F6] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={addStatus === 'loading'}
                  className="px-6 py-2.5 rounded-full bg-[#0D9488] text-white font-button font-extrabold text-xs hover:bg-[#0F766E] active:scale-98 transition-all cursor-pointer shadow-xs flex items-center gap-2"
                >
                  {addStatus === 'loading' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>Logging Stock...</span>
                    </>
                  ) : (
                    <span>Add to Logistics Grid</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
