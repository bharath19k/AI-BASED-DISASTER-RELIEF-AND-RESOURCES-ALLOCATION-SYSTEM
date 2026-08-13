import React, { useState, useEffect } from "react";
import { useLive } from "../context/LiveContext";
import { useAuth } from "../context/AuthContext";
import { PERMISSIONS } from "../config/permissions";
import Pagination from "../components/Pagination";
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
  const { resources = [], dispatchResource, restockResource, createNewResource, dispatchedMap = {} } = useLive();
  const { user, hasPermission } = useAuth();

  const canRestock = user?.role === "ADMIN" || user?.role === "NGO" || hasPermission(PERMISSIONS.RESOURCES_MANAGE);

  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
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

  const itemsPerPage = 6;
  const totalPages = Math.ceil(filteredResources.length / itemsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, categoryFilter]);

  useEffect(() => {
    if (totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);

  const paginatedResources = filteredResources.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Dispatch Modal State
  const [dispatchModalResource, setDispatchModalResource] = useState(null);
  const [dispatchQty, setDispatchQty] = useState(50);
  const [dispatchError, setDispatchError] = useState("");
  const [lastDispatchedQty, setLastDispatchedQty] = useState({});

  // Restock Modal State
  const [restockModalResource, setRestockModalResource] = useState(null);
  const [restockQty, setRestockQty] = useState(100);
  const [restockError, setRestockError] = useState("");
  const [isRestocking, setIsRestocking] = useState(false);

  const handleOpenDispatchModal = (res) => {
    const availableStock = res.quantityAvailable ?? res.quantity ?? 0;
    setDispatchModalResource(res);
    setDispatchQty(Math.min(50, Math.max(1, availableStock)));
    setDispatchError("");
  };

  const handleQtyChange = (val, maxStock) => {
    setDispatchQty(val);
    const num = Number(val);
    if (isNaN(num) || num <= 0 || !Number.isInteger(num)) {
      setDispatchError(`Quantity must be a whole number between 1 and ${maxStock}.`);
    } else if (num > maxStock) {
      setDispatchError(`Quantity cannot exceed available stock of ${maxStock}.`);
    } else {
      setDispatchError("");
    }
  };

  const handleIncrement = (maxStock) => {
    const current = Number(dispatchQty) || 0;
    if (current < maxStock) {
      handleQtyChange(current + 1, maxStock);
    }
  };

  const handleDecrement = (maxStock) => {
    const current = Number(dispatchQty) || 0;
    if (current > 1) {
      handleQtyChange(current - 1, maxStock);
    }
  };

  const handleConfirmDispatch = async (e) => {
    e.preventDefault();
    if (!dispatchModalResource) return;

    const resId = dispatchModalResource.id;
    const maxStock = dispatchModalResource.quantityAvailable ?? dispatchModalResource.quantity ?? 0;
    const qtyToDispatch = Number(dispatchQty);

    if (isNaN(qtyToDispatch) || qtyToDispatch <= 0 || !Number.isInteger(qtyToDispatch)) {
      setDispatchError(`Quantity must be a whole number between 1 and ${maxStock}.`);
      return;
    }

    if (qtyToDispatch > maxStock) {
      setDispatchError(`Quantity cannot exceed available stock of ${maxStock}.`);
      return;
    }

    setDispatchStatus((prev) => ({ ...prev, [resId]: "loading" }));
    setDispatchError("");

    try {
      await dispatchResource(resId, qtyToDispatch);
      setDispatchStatus((prev) => ({ ...prev, [resId]: "success" }));
      setLastDispatchedQty((prev) => ({ ...prev, [resId]: qtyToDispatch }));
      setStatusMessage(`${qtyToDispatch} ${dispatchModalResource.unit || "Units"} dispatched successfully from stock inventory.`);
      setDispatchModalResource(null);
    } catch (err) {
      setDispatchStatus((prev) => ({ ...prev, [resId]: "error" }));
      setDispatchError("Dispatch failed: " + (err.message || "Server error"));
      setTimeout(() => setDispatchStatus((prev) => ({ ...prev, [resId]: null })), 3500);
    }
  };

  const handleOpenRestockModal = (res) => {
    setRestockModalResource(res);
    setRestockQty(100);
    setRestockError("");
  };

  const handleRestockQtyChange = (val) => {
    setRestockQty(val);
    const num = Number(val);
    if (isNaN(num) || num <= 0 || !Number.isInteger(num)) {
      setRestockError("Quantity to add must be a positive whole number.");
    } else {
      setRestockError("");
    }
  };

  const handleRestockIncrement = () => {
    const current = Number(restockQty) || 0;
    handleRestockQtyChange(current + 50);
  };

  const handleRestockDecrement = () => {
    const current = Number(restockQty) || 0;
    if (current > 10) {
      handleRestockQtyChange(Math.max(1, current - 50));
    }
  };

  const handleConfirmRestock = async (e) => {
    e.preventDefault();
    if (!restockModalResource) return;

    const resId = restockModalResource.id;
    const qtyToAdd = Number(restockQty);

    if (isNaN(qtyToAdd) || qtyToAdd <= 0 || !Number.isInteger(qtyToAdd)) {
      setRestockError("Quantity to add must be a positive whole number.");
      return;
    }

    setIsRestocking(true);
    setRestockError("");

    try {
      await restockResource(resId, qtyToAdd);
      setStatusMessage(`Restocked ${qtyToAdd} ${restockModalResource.unit || "Units"} of ${restockModalResource.resourceName || restockModalResource.name || "Resource"} successfully.`);
      setRestockModalResource(null);
    } catch (err) {
      setRestockError("Restock failed: " + (err.message || "Server error"));
    } finally {
      setIsRestocking(false);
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
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedResources.map((res) => {
                const resName = res.resourceName || res.name || "Supply Stock";
                const resType = res.resourceType || res.category || "GENERAL";
                const qty = res.quantityAvailable ?? res.quantity ?? 0;
                const location = res.warehouseLocation || res.locationName || "Central Warehouse";
                const unitStr = res.unit || "Units";
                const isLoadingState = dispatchStatus[res.id] === 'loading';
                const isDispatched = Boolean(dispatchedMap[res.id] || dispatchStatus[res.id] === 'success');
                const dispatchedQtyVal = typeof dispatchedMap[res.id] === 'number' 
                  ? dispatchedMap[res.id] 
                  : (lastDispatchedQty[res.id] || 50);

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
                      <div className="flex justify-between items-center text-xs font-button font-extrabold text-[#0F172A]">
                        <span>Stock Quantity:</span>
                        {qty === 0 ? (
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-button font-extrabold uppercase bg-red-100 text-red-600 border border-red-200">
                            OUT OF STOCK
                          </span>
                        ) : (
                          <span className="font-number text-sm font-black text-[#0F172A]">{Number(qty).toLocaleString()} {unitStr}</span>
                        )}
                      </div>
                      
                      <div className="w-full bg-[#F4F8F6] h-2.5 rounded-full overflow-hidden border border-[#E2E8F0]">
                        <div 
                          className={`h-full ${qty === 0 ? "bg-red-500" : qty < 100 ? "bg-[#DC2626]" : "bg-[#0D9488]"}`}
                          style={{ width: `${Math.min(100, (qty / 5000) * 100)}%` }}
                        />
                      </div>
                    </div>

                    {qty === 0 ? (
                      canRestock ? (
                        <button
                          onClick={() => handleOpenRestockModal(res)}
                          className="w-full py-3 rounded-full bg-[#0D9488] hover:bg-[#0F766E] text-white font-button font-extrabold text-xs transition-all cursor-pointer flex items-center justify-center gap-2 shadow-xs"
                        >
                          <Plus className="w-4 h-4 text-white" />
                          <span>Restock Resource</span>
                        </button>
                      ) : (
                        <button
                          disabled
                          className="w-full py-3 rounded-full bg-slate-100 text-slate-400 font-button font-extrabold text-xs cursor-not-allowed flex items-center justify-center gap-2 border border-slate-200"
                        >
                          <AlertTriangle className="w-4 h-4 text-slate-400" />
                          <span>OUT OF STOCK</span>
                        </button>
                      )
                    ) : (
                      <div className="space-y-2">
                        <button
                          onClick={() => handleOpenDispatchModal(res)}
                          disabled={isLoadingState}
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
                              <span>✓ Dispatched {dispatchedQtyVal} Units</span>
                            </>
                          ) : (
                            <>
                              <Truck className="w-4 h-4 text-[#0D9488]" />
                              <span>Dispatch Emergency Supply</span>
                            </>
                          )}
                        </button>

                        {canRestock && (
                          <button
                            onClick={() => handleOpenRestockModal(res)}
                            className="w-full py-2 rounded-full text-[#0D9488] hover:bg-[#E6F4F1] font-button font-extrabold text-xs transition-all cursor-pointer flex items-center justify-center gap-1.5 border border-[#B2E2D8]"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Restock Resource</span>
                          </button>
                        )}
                      </div>
                    )}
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

      {/* DISPATCH RESOURCE MODAL */}
      {dispatchModalResource && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-[#E2E8F0] relative">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-[#E6F4F1] border border-[#B2E2D8] flex items-center justify-center shrink-0">
                  <Truck className="w-5 h-5 text-[#0D9488]" />
                </div>
                <div>
                  <h3 className="text-lg font-heading font-extrabold text-[#0F172A]">Dispatch Resource</h3>
                  <span className="text-xs font-tech text-[#64748B] font-bold">LOGISTICS COMMAND</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDispatchModalResource(null)}
                className="p-1.5 text-[#64748B] hover:text-[#0F172A] hover:bg-[#F4F8F6] rounded-full transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Resource Summary Info */}
            <div className="p-4 rounded-2xl bg-[#F8FAF9] border border-[#E2E8F0] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-button font-extrabold text-[#0F172A]">Item Name:</span>
                <span className="text-xs font-heading font-extrabold text-[#0D9488]">
                  {dispatchModalResource.resourceName || dispatchModalResource.name || "Supply Item"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-button font-extrabold text-[#0F172A]">Available Quantity:</span>
                <span className="text-sm font-number font-black text-[#0F172A]">
                  {(dispatchModalResource.quantityAvailable ?? dispatchModalResource.quantity ?? 0).toLocaleString()}{" "}
                  {dispatchModalResource.unit || "Units"}
                </span>
              </div>
              {(dispatchModalResource.resourceType || dispatchModalResource.category) && (
                <div className="flex items-center justify-between text-xs font-body text-[#64748B]">
                  <span>Category:</span>
                  <span className="font-tech text-[11px] font-bold uppercase text-[#0F172A]">
                    {dispatchModalResource.resourceType || dispatchModalResource.category}
                  </span>
                </div>
              )}
            </div>

            {/* Quantity Form */}
            <form onSubmit={handleConfirmDispatch} className="space-y-5">
              <div>
                <label className="block text-xs font-button font-extrabold text-[#0F172A] uppercase mb-2">
                  Quantity to Dispatch
                </label>
                
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleDecrement(dispatchModalResource.quantityAvailable ?? dispatchModalResource.quantity ?? 0)}
                    disabled={Number(dispatchQty) <= 1}
                    className="w-12 h-12 rounded-2xl border border-[#E2E8F0] bg-[#F8FAF9] hover:bg-[#E2E8F0] text-[#0F172A] font-black text-xl flex items-center justify-center transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shrink-0"
                  >
                    -
                  </button>

                  <input
                    type="number"
                    min={1}
                    max={dispatchModalResource.quantityAvailable ?? dispatchModalResource.quantity ?? 0}
                    value={dispatchQty}
                    onChange={(e) => handleQtyChange(e.target.value, dispatchModalResource.quantityAvailable ?? dispatchModalResource.quantity ?? 0)}
                    className="w-full text-center px-4 py-3 rounded-2xl border border-[#E2E8F0] text-base font-number font-black text-[#0F172A] bg-white focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none"
                  />

                  <button
                    type="button"
                    onClick={() => handleIncrement(dispatchModalResource.quantityAvailable ?? dispatchModalResource.quantity ?? 0)}
                    disabled={Number(dispatchQty) >= (dispatchModalResource.quantityAvailable ?? dispatchModalResource.quantity ?? 0)}
                    className="w-12 h-12 rounded-2xl border border-[#E2E8F0] bg-[#F8FAF9] hover:bg-[#E2E8F0] text-[#0F172A] font-black text-xl flex items-center justify-center transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shrink-0"
                  >
                    +
                  </button>
                </div>

                {/* Validation Message */}
                {dispatchError && (
                  <p className="mt-2 text-xs font-button font-extrabold text-[#DC2626] flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    <span>{dispatchError}</span>
                  </p>
                )}
              </div>

              {/* Quick Select Buttons */}
              <div>
                <span className="block text-[11px] font-button font-extrabold text-[#64748B] uppercase mb-2">
                  Quick Select Quantity
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {[10, 25, 50, 100].map((preset) => {
                    const maxStock = dispatchModalResource.quantityAvailable ?? dispatchModalResource.quantity ?? 0;
                    const isDisabled = preset > maxStock;
                    return (
                      <button
                        key={preset}
                        type="button"
                        disabled={isDisabled}
                        onClick={() => handleQtyChange(preset, maxStock)}
                        className={`px-3 py-1.5 rounded-full text-xs font-button font-extrabold border transition-all cursor-pointer ${
                          Number(dispatchQty) === preset
                            ? "bg-[#0D9488] text-white border-[#0D9488]"
                            : isDisabled
                            ? "bg-slate-100 text-slate-300 border-slate-200 cursor-not-allowed"
                            : "bg-[#F4F8F6] text-[#0F172A] border-[#E2E8F0] hover:bg-[#E6F4F1] hover:border-[#0D9488]"
                        }`}
                      >
                        {preset}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => {
                      const maxStock = dispatchModalResource.quantityAvailable ?? dispatchModalResource.quantity ?? 0;
                      handleQtyChange(maxStock, maxStock);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-button font-extrabold border transition-all cursor-pointer ${
                      Number(dispatchQty) === (dispatchModalResource.quantityAvailable ?? dispatchModalResource.quantity ?? 0)
                        ? "bg-[#0F172A] text-white border-[#0F172A]"
                        : "bg-[#F8FAF9] text-[#0D9488] border-[#0D9488]/40 hover:bg-[#0D9488] hover:text-white"
                    }`}
                  >
                    MAX
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() => setDispatchModalResource(null)}
                  className="px-5 py-2.5 rounded-full border border-[#E2E8F0] text-[#64748B] font-button font-extrabold text-xs hover:bg-[#F4F8F6] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={Boolean(dispatchError) || dispatchStatus[dispatchModalResource.id] === 'loading'}
                  className="px-6 py-2.5 rounded-full bg-[#0D9488] text-white font-button font-extrabold text-xs hover:bg-[#0F766E] active:scale-98 transition-all cursor-pointer shadow-xs flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {dispatchStatus[dispatchModalResource.id] === 'loading' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>Dispatching...</span>
                    </>
                  ) : (
                    <>
                      <Truck className="w-4 h-4 text-white" />
                      <span>Confirm Dispatch</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* RESTOCK RESOURCE MODAL */}
      {restockModalResource && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-[#E2E8F0] relative">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-[#E6F4F1] border border-[#B2E2D8] flex items-center justify-center shrink-0">
                  <Plus className="w-5 h-5 text-[#0D9488]" />
                </div>
                <div>
                  <h3 className="text-lg font-heading font-extrabold text-[#0F172A]">Restock Resource</h3>
                  <span className="text-xs font-tech text-[#64748B] font-bold">INVENTORY MANAGEMENT</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setRestockModalResource(null)}
                className="p-1.5 text-[#64748B] hover:text-[#0F172A] hover:bg-[#F4F8F6] rounded-full transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Resource Summary Info */}
            <div className="p-4 rounded-2xl bg-[#F8FAF9] border border-[#E2E8F0] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-button font-extrabold text-[#0F172A]">Resource Name:</span>
                <span className="text-xs font-heading font-extrabold text-[#0D9488]">
                  {restockModalResource.resourceName || restockModalResource.name || "Supply Item"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-button font-extrabold text-[#0F172A]">Current Stock:</span>
                <span className="text-sm font-number font-black text-[#0F172A]">
                  {(restockModalResource.quantityAvailable ?? restockModalResource.quantity ?? 0).toLocaleString()}{" "}
                  {restockModalResource.unit || "Units"}
                </span>
              </div>
              {(restockModalResource.resourceType || restockModalResource.category) && (
                <div className="flex items-center justify-between text-xs font-body text-[#64748B]">
                  <span>Category:</span>
                  <span className="font-tech text-[11px] font-bold uppercase text-[#0F172A]">
                    {restockModalResource.resourceType || restockModalResource.category}
                  </span>
                </div>
              )}
            </div>

            {/* Restock Form */}
            <form onSubmit={handleConfirmRestock} className="space-y-5">
              <div>
                <label className="block text-xs font-button font-extrabold text-[#0F172A] uppercase mb-2">
                  Quantity to Add
                </label>
                
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleRestockDecrement()}
                    disabled={Number(restockQty) <= 1}
                    className="w-12 h-12 rounded-2xl border border-[#E2E8F0] bg-[#F8FAF9] hover:bg-[#E2E8F0] text-[#0F172A] font-black text-xl flex items-center justify-center transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shrink-0"
                  >
                    -
                  </button>

                  <input
                    type="number"
                    min={1}
                    value={restockQty}
                    onChange={(e) => handleRestockQtyChange(e.target.value)}
                    className="w-full text-center px-4 py-3 rounded-2xl border border-[#E2E8F0] text-base font-number font-black text-[#0F172A] bg-white focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none"
                  />

                  <button
                    type="button"
                    onClick={() => handleRestockIncrement()}
                    className="w-12 h-12 rounded-2xl border border-[#E2E8F0] bg-[#F8FAF9] hover:bg-[#E2E8F0] text-[#0F172A] font-black text-xl flex items-center justify-center transition-colors cursor-pointer shrink-0"
                  >
                    +
                  </button>
                </div>

                {/* Validation Message */}
                {restockError && (
                  <p className="mt-2 text-xs font-button font-extrabold text-[#DC2626] flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    <span>{restockError}</span>
                  </p>
                )}
              </div>

              {/* Quick Add Presets */}
              <div>
                <span className="block text-[11px] font-button font-extrabold text-[#64748B] uppercase mb-2">
                  Quick Add
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {[50, 100, 250, 500].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => handleRestockQtyChange(preset)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-button font-extrabold border transition-all cursor-pointer ${
                        Number(restockQty) === preset
                          ? "bg-[#0D9488] text-white border-[#0D9488]"
                          : "bg-[#F4F8F6] text-[#0F172A] border-[#E2E8F0] hover:bg-[#E6F4F1] hover:border-[#0D9488]"
                      }`}
                    >
                      +{preset}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() => setRestockModalResource(null)}
                  className="px-5 py-2.5 rounded-full border border-[#E2E8F0] text-[#64748B] font-button font-extrabold text-xs hover:bg-[#F4F8F6] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={Boolean(restockError) || isRestocking}
                  className="px-6 py-2.5 rounded-full bg-[#0D9488] text-white font-button font-extrabold text-xs hover:bg-[#0F766E] active:scale-98 transition-all cursor-pointer shadow-xs flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isRestocking ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>Restocking...</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4 text-white" />
                      <span>Confirm Restock</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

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
