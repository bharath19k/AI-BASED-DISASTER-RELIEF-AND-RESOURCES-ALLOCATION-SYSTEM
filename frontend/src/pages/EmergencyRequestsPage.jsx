import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useLive } from "../context/LiveContext";
import { useAuth } from "../context/AuthContext";
import { ALL_STATES, getDistrictsForState } from "../data/indiaLocations";
import { PERMISSIONS } from "../config/permissions";
import Pagination from "../components/Pagination";
import { 
  ShieldAlert, 
  MapPin, 
  Search, 
  Phone, 
  Users, 
  Clock, 
  CheckCircle2, 
  Plus, 
  Send,
  Navigation,
  AlertTriangle,
  Loader2,
  X
} from "lucide-react";

export const EmergencyRequestsPage = () => {
  const { requests = [], raiseEmergencyRequest, updateRequestStatus } = useLive();
  const { user, hasPermission } = useAuth();
  const [searchParams] = useSearchParams();

  const [statusFilter, setStatusFilter] = useState("ALL");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const [showNewModal, setShowNewModal] = useState(searchParams.get("action") === "new");

  // Form State with default options
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [urgencyLevel, setUrgencyLevel] = useState("");
  const [peopleCount, setPeopleCount] = useState(2);
  const [address, setAddress] = useState("");
  const [state, setState] = useState("Kerala");
  const [district, setDistrict] = useState("Wayanad");
  const [phone, setPhone] = useState(user?.phone || "");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [updatingStatusMap, setUpdatingStatusMap] = useState({}); // { [reqId]: 'updating' }
  const [toastMessage, setToastMessage] = useState("");

  const filteredRequests = (requests || []).filter((r) => {
    const matchesStatus = statusFilter === "ALL" || r.status === statusFilter;
    const matchesCat = categoryFilter === "ALL" || r.category === categoryFilter;
    const matchesSearch = 
      (r.title || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (r.address || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (r.citizenName || "").toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesCat && matchesSearch;
  });

  const itemsPerPage = 6;
  const totalPages = Math.ceil(filteredRequests.length / itemsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, statusFilter, categoryFilter]);

  useEffect(() => {
    if (totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);

  const paginatedRequests = filteredRequests.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleCreateRequest = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await raiseEmergencyRequest({
        citizenId: user?.id || "usr-anon",
        citizenName: user?.name || "Citizen",
        phone: phone || "+91 98877 66554",
        title: title || "Emergency Rescue Needed",
        category: category || "EVACUATION",
        severity: urgencyLevel || "HIGH",
        urgency: urgencyLevel || "HIGH",
        description,
        peopleCount,
        address: address || "Chooralmala Market Road, Wayanad",
        district,
        state,
        lat: 11.605,
        lng: 76.083
      });

      setShowNewModal(false);
      setTitle("");
      setDescription("");
      setAddress("");
      setCategory("");
      setUrgencyLevel("");
      setToastMessage("Emergency SOS Signal broadcast successfully dispatched to nearest Rescue Command!");
      setTimeout(() => setToastMessage(""), 4000);
    } catch (err) {
      setToastMessage("Failed to submit report: " + (err.message || "Server error"));
      setTimeout(() => setToastMessage(""), 4000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStatusChange = async (requestId, newStatus) => {
    setUpdatingStatusMap(prev => ({ ...prev, [requestId]: true }));
    try {
      await updateRequestStatus(requestId, newStatus, user?.id, user?.name);
      setToastMessage(`Incident #${requestId} status updated to ${newStatus}.`);
      setTimeout(() => setToastMessage(""), 3500);
    } catch (err) {
      setToastMessage("Failed to update status: " + (err.message || "Server error"));
      setTimeout(() => setToastMessage(""), 3500);
    } finally {
      setUpdatingStatusMap(prev => ({ ...prev, [requestId]: false }));
    }
  };

  return (
    <div className="min-h-screen bg-mixture-canvas py-8 px-4 sm:px-6 lg:px-8 font-body text-[#0F172A]">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Disaster Photo Overlay Hero Header Card */}
        <div className="bg-disaster-overlay-alert text-white rounded-3xl p-8 sm:p-10 border border-red-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
          <div className="space-y-3 max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-button font-extrabold text-white">
              <ShieldAlert className="w-4 h-4 text-red-400 animate-pulse" />
              <span>NATIONAL EMERGENCY RESPONSE GRID</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-display font-black text-white tracking-tight leading-tight">
              Emergency Incident & Multi-Hazard SOS Matrix
            </h1>
            <p className="text-sm sm:text-base text-slate-200 font-body leading-relaxed max-w-xl">
              Log distress signals with precise coordinates and casualty estimates to trigger automated multi-location resource triage.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowNewModal(true)}
            className="px-6 py-3.5 rounded-full bg-[#DC2626] text-white font-button font-extrabold text-xs sm:text-sm shadow-md hover:bg-[#B91C1C] hover:scale-[1.02] active:scale-98 transition-all flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap relative z-10"
          >
            <ShieldAlert className="w-5 h-5" />
            <span>+ Report Disaster / Raise SOS</span>
          </button>
        </div>

        {/* Toast Notification Banner */}
        {toastMessage && (
          <div className="p-4 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] text-xs font-button font-extrabold flex items-center gap-2.5 shadow-xs animate-in fade-in">
            <CheckCircle2 className="w-4.5 h-4.5 shrink-0 text-[#059669]" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Filter Controls & Search Bar */}
        <div className="editorial-card p-4 flex flex-col sm:flex-row items-center justify-between gap-4 border border-[#E2E8F0] shadow-2xs">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 absolute left-4 top-3.5 text-[#64748B]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 rounded-full border border-[#E2E8F0] text-xs sm:text-sm font-body text-[#0F172A] bg-white placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] transition-all"
              placeholder="Search SOS calls by title, location, or citizen..."
            />
          </div>

          {/* Segmented Filter Buttons */}
          <div className="flex items-center p-1.5 rounded-full bg-[#F4F8F6] border border-[#E2E8F0] w-full sm:w-auto overflow-x-auto gap-1">
            {["ALL", "PENDING", "DISPATCHED", "RESOLVED"].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-4 py-1.5 rounded-full text-xs font-button font-extrabold transition-all cursor-pointer whitespace-nowrap ${
                  statusFilter === st
                    ? "bg-[#0D9488] text-white shadow-2xs"
                    : "text-[#64748B] hover:text-[#0F172A] hover:bg-white/60"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Incident Cards Grid */}
        {filteredRequests.length === 0 ? (
          <div className="editorial-card p-12 text-center space-y-3 border border-[#E2E8F0]">
            <ShieldAlert className="w-12 h-12 text-[#94A3B8] mx-auto" />
            <h3 className="text-lg font-heading font-extrabold text-[#0F172A]">No Emergency SOS Signals Found</h3>
            <p className="text-xs text-[#64748B] max-w-sm mx-auto">There are currently no distress calls matching your active filter criteria.</p>
            <button
              onClick={() => setShowNewModal(true)}
              className="mt-2 px-6 py-2.5 rounded-full bg-[#DC2626] text-white font-button font-extrabold text-xs shadow-xs hover:bg-[#B91C1C] transition-all cursor-pointer"
            >
              + Report Disaster / Raise SOS
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedRequests.map((req) => {
                const isCritical = (req.priorityLevel || req.severity) === "CRITICAL";
                const isUpdating = updatingStatusMap[req.id];
                const priorityScore = req.aiPriorityScore || (isCritical ? 92 : 68);
                const priorityLevel = req.priorityLevel || req.severity || "HIGH";
                const distKm = req.distanceKm || 3.5;

                return (
                  <div key={req.id} className="editorial-card p-6 flex flex-col justify-between space-y-5 hover-lift border border-[#E2E8F0] relative overflow-hidden">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-button font-black uppercase border ${
                            isCritical ? "bg-[#DC2626]/10 text-[#DC2626] border-[#DC2626]/20" : "bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/20"
                          }`}>
                            AI Priority: {priorityLevel} ({priorityScore})
                          </span>
                          <span className="px-2 py-0.5 rounded-full text-[9px] font-tech font-bold bg-slate-100 text-slate-700 border border-slate-200">
                            {req.category}
                          </span>
                        </div>
                        <span className="text-[11px] font-button font-bold text-[#64748B] shrink-0">
                          {new Date(req.createdAt || req.timestamp || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>

                      <h3 className="text-base font-heading font-black text-[#0F172A] leading-snug">{req.title}</h3>
                      <p className="text-xs text-[#64748B] font-body line-clamp-2 leading-relaxed">{req.description}</p>
                    </div>

                    <div className="space-y-2 text-xs font-body text-[#64748B] pt-2 border-t border-[#F1F5F9]">
                      <div className="flex items-center justify-between text-xs font-semibold text-[#0F172A]">
                        <div className="flex items-center gap-1.5 truncate">
                          <MapPin className="w-4 h-4 text-[#0D9488] shrink-0" />
                          <span className="truncate">{req.address}</span>
                        </div>
                        <span className="text-[11px] font-tech text-[#0D9488] font-bold shrink-0 ml-1">
                          📍 {distKm} km
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-xs text-[#64748B] pt-1">
                        <span>Severity: <strong className="font-button text-[#0F172A] font-bold">{req.severity || "HIGH"}</strong></span>
                        <span>Urgency: <strong className="font-button text-[#0D9488] font-bold">{req.urgency || req.severity || "HIGH"}</strong></span>
                      </div>

                      <div className="flex items-center justify-between text-xs text-[#64748B]">
                        <span>Victims: <strong className="font-number text-[#0F172A] font-bold">{req.peopleCount || 1}</strong></span>
                        <span>Contact: <strong className="font-tech text-[#0F172A] font-semibold">{req.phone}</strong></span>
                      </div>
                    </div>

                    <div className="pt-2">
                      {hasPermission(PERMISSIONS.SOS_MANAGE) ? (
                        <>
                          {req.status === "PENDING" && (
                            <button
                              onClick={() => handleStatusChange(req.id, "DISPATCHED")}
                              disabled={isUpdating}
                              className="w-full py-3 rounded-full bg-[#0D9488] text-white font-button font-extrabold text-xs shadow-xs hover:bg-[#0F766E] transition-all cursor-pointer flex items-center justify-center gap-2"
                            >
                              {isUpdating ? <Loader2 className="w-4 h-4 text-white animate-spin" /> : <span>Accept & Dispatch Team</span>}
                            </button>
                          )}
                          {req.status === "DISPATCHED" && (
                            <button
                              onClick={() => handleStatusChange(req.id, "RESOLVED")}
                              disabled={isUpdating}
                              className="w-full py-3 rounded-full bg-[#059669] text-white font-button font-extrabold text-xs shadow-xs hover:bg-[#047857] transition-all cursor-pointer flex items-center justify-center gap-2"
                            >
                              {isUpdating ? <Loader2 className="w-4 h-4 text-white animate-spin" /> : <span>Mark Incident Resolved</span>}
                            </button>
                          )}
                          {req.status === "RESOLVED" && (
                            <div className="w-full py-2.5 rounded-full bg-[#ECFDF5] text-[#059669] text-center font-button font-extrabold text-xs border border-[#A7F3D0]">
                              ✓ Mission Completed
                            </div>
                          )}
                        </>
                      ) : (
                        <div className="w-full py-2.5 rounded-full bg-[#F4F8F6] text-[#64748B] text-center font-button font-bold text-xs border border-[#E2E8F0]">
                          {req.status === "PENDING" ? "⏳ In Operational Triage" : req.status === "DISPATCHED" ? "🚀 Rescue Team En Route" : "✓ Incident Resolved"}
                        </div>
                      )}
                    </div>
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

      {/* EMERGENCY REPORT SOS MODAL DIALOG */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-[#E2E8F0] relative max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
              <div className="flex items-center gap-2.5">
                <ShieldAlert className="w-6 h-6 text-[#DC2626]" />
                <h3 className="text-lg font-heading font-extrabold text-[#0F172A]">Log Emergency SOS Signal</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                className="p-1.5 text-[#64748B] hover:text-[#0F172A] hover:bg-[#F4F8F6] rounded-full transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateRequest} className="space-y-4">
              <div>
                <label className="block text-xs font-button font-extrabold text-[#0F172A] uppercase mb-1">Incident Title *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-[#E2E8F0] text-xs sm:text-sm font-body text-[#0F172A] bg-white placeholder:text-[#94A3B8] focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none transition-all"
                  placeholder="e.g. Flood water rising rapidly near market square"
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
                    value={urgencyLevel}
                    onChange={(e) => setUrgencyLevel(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl border border-[#E2E8F0] text-xs sm:text-sm font-button font-extrabold text-[#0F172A] bg-white focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none cursor-pointer"
                  >
                    <option value="">Select Urgency Level</option>
                    <option value="CRITICAL">CRITICAL</option>
                    <option value="HIGH">HIGH</option>
                    <option value="MEDIUM">MEDIUM</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-button font-extrabold text-[#0F172A] uppercase mb-1">Estimated Victims</label>
                  <input
                    type="number"
                    min={1}
                    value={peopleCount}
                    onChange={(e) => setPeopleCount(parseInt(e.target.value) || 1)}
                    className="w-full px-4 py-3 rounded-2xl border border-[#E2E8F0] text-xs sm:text-sm font-body text-[#0F172A] bg-white focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-button font-extrabold text-[#0F172A] uppercase mb-1">Contact Phone</label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +91 98877 66554"
                    className="w-full px-4 py-3 rounded-2xl border border-[#E2E8F0] text-xs sm:text-sm font-body text-[#0F172A] bg-white placeholder:text-[#94A3B8] focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-button font-extrabold text-[#0F172A] uppercase mb-1">Location Address</label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="e.g. Chooralmala Market Road, Wayanad, Kerala"
                  className="w-full px-4 py-3 rounded-2xl border border-[#E2E8F0] text-xs sm:text-sm font-body text-[#0F172A] bg-white placeholder:text-[#94A3B8] focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-button font-extrabold text-[#0F172A] uppercase mb-1">Detailed Description</label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your current status, trapped individuals, and access route..."
                  className="w-full px-4 py-3 rounded-2xl border border-[#E2E8F0] text-xs sm:text-sm font-body text-[#0F172A] bg-white placeholder:text-[#94A3B8] focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() => setShowNewModal(false)}
                  className="px-5 py-2.5 rounded-full border border-[#E2E8F0] text-[#64748B] font-button font-extrabold text-xs hover:bg-[#F4F8F6] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2.5 rounded-full bg-[#DC2626] text-white font-button font-extrabold text-xs hover:bg-[#B91C1C] active:scale-98 transition-all flex items-center gap-2 cursor-pointer shadow-xs"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Broadcasting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Dispatch SOS Signal</span>
                    </>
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
