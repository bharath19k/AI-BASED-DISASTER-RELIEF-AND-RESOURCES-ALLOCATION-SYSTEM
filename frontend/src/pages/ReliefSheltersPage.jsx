import React, { useState, useEffect } from "react";
import { useLive } from "../context/LiveContext";
import { useAuth } from "../context/AuthContext";
import { PERMISSIONS } from "../config/permissions";
import Pagination from "../components/Pagination";
import { Building2, MapPin, Phone, Users, Plus, Search, ShieldCheck, X, CheckCircle2, Loader2 } from "lucide-react";

export const ReliefSheltersPage = () => {
  const { shelters = [], createNewShelter } = useLive();
  const { hasPermission } = useAuth();

  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showAddModal, setShowAddModal] = useState(false);

  // Form State
  const [name, setName] = useState("");
  const [capacity, setCapacity] = useState(800);
  const [currentOccupancy, setCurrentOccupancy] = useState(150);
  const [address, setAddress] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const filteredShelters = (shelters || []).filter((s) => {
    const sName = s.shelterName || s.name || "";
    const sLoc = s.location || s.address || "";
    const sContact = s.contactPerson || "";
    return (
      sName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sLoc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sContact.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const itemsPerPage = 6;
  const totalPages = Math.ceil(filteredShelters.length / itemsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  useEffect(() => {
    if (totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);

  const paginatedShelters = filteredShelters.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleAddShelter = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await createNewShelter({
        shelterName: name || "Community Relief Shelter",
        capacity,
        occupied: currentOccupancy,
        location: address || "St. Joseph Higher Secondary School, Meppadi, Kerala",
        contactPerson: contactPerson || "Tehsildar Officer",
        contactPhone: contactPhone || "+91 94477 12345",
        status: "AVAILABLE"
      });
      setToastMessage("New Relief Camp successfully registered on national grid!");
      setShowAddModal(false);
      setName("");
      setAddress("");
      setContactPerson("");
      setContactPhone("");
      setTimeout(() => setToastMessage(""), 4000);
    } catch (err) {
      setToastMessage("Error adding shelter: " + (err.message || "Server error"));
      setTimeout(() => setToastMessage(""), 4000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-mixture-canvas py-8 px-4 sm:px-6 lg:px-8 font-body text-[#0F172A]">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Disaster Photography Background Overlay Hero Banner Card */}
        <div className="bg-disaster-overlay-medical text-white rounded-3xl p-8 sm:p-10 border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
          <div className="space-y-3 max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-button font-extrabold text-white">
              <Building2 className="w-4 h-4 text-[#0D9488]" />
              <span>RELIEF CAMPS & HOSPITALS DIRECTORY</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-display font-black text-white tracking-tight leading-tight">
              Government Relief Shelters Directory
            </h1>
            <p className="text-sm sm:text-base text-slate-200 font-body leading-relaxed max-w-xl">
              Live capacity monitoring, bed availability gauges, and emergency camp manager contacts.
            </p>
          </div>

          {hasPermission(PERMISSIONS.SHELTERS_MANAGE) && (
            <button
              onClick={() => setShowAddModal(true)}
              className="px-6 py-3.5 rounded-full bg-[#0D9488] text-white font-button font-extrabold text-xs sm:text-sm shadow-md hover:bg-[#0F766E] hover:scale-[1.02] active:scale-98 transition-all flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap relative z-10"
            >
              <Plus className="w-5 h-5" />
              <span>+ Register Relief Shelter</span>
            </button>
          )}
        </div>

        {/* Non-blocking Toast Banner */}
        {toastMessage && (
          <div className="p-4 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] text-xs font-button font-extrabold flex items-center gap-2.5 shadow-xs animate-in fade-in">
            <CheckCircle2 className="w-4.5 h-4.5 shrink-0 text-[#059669]" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Search Bar */}
        <div className="editorial-card p-4 border border-[#E2E8F0] shadow-2xs">
          <div className="relative w-full">
            <Search className="w-4 h-4 absolute left-4 top-3.5 text-[#64748B]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 rounded-full border border-[#E2E8F0] text-xs sm:text-sm font-body text-[#0F172A] bg-white placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] transition-all"
              placeholder="Search relief camp by name, address, or manager..."
            />
          </div>
        </div>

        {/* Shelters Grid */}
        {filteredShelters.length === 0 ? (
          <div className="editorial-card p-12 text-center space-y-3 border border-[#E2E8F0]">
            <Building2 className="w-12 h-12 text-[#94A3B8] mx-auto" />
            <h3 className="text-lg font-heading font-extrabold text-[#0F172A]">No Relief Shelters Found</h3>
            <p className="text-xs text-[#64748B] max-w-sm mx-auto">There are currently no active relief camps matching your search query.</p>
            {hasPermission(PERMISSIONS.SHELTERS_MANAGE) && (
              <button
                onClick={() => setShowAddModal(true)}
                className="mt-2 px-6 py-2.5 rounded-full bg-[#0D9488] text-white font-button font-extrabold text-xs shadow-xs hover:bg-[#0F766E] transition-all cursor-pointer"
              >
                + Register Relief Shelter
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedShelters.map((shl) => {
                const nameStr = shl.shelterName || shl.name || "Relief Shelter";
                const locationStr = shl.location || shl.address || "Emergency Location";
                const cap = shl.capacity || 500;
                const occ = shl.occupied ?? shl.currentOccupancy ?? 0;
                const occupancyPct = Math.min(100, Math.round((occ / cap) * 100));

                return (
                  <div key={shl.id} className="editorial-card p-6 flex flex-col justify-between space-y-4 hover-lift border border-[#E2E8F0]">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="px-3 py-1 rounded-full text-[10px] font-button font-extrabold uppercase bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
                          GOVT APPROVED
                        </span>
                        <span className="text-xs font-tech text-[#64748B] font-bold">ID: #{shl.id}</span>
                      </div>

                      <h3 className="text-base font-heading font-black text-[#0F172A]">{nameStr}</h3>
                      <p className="text-xs text-[#64748B] font-body flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-[#0D9488] shrink-0" />
                        <span className="truncate">{locationStr}</span>
                      </p>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-[#F1F5F9]">
                      <div className="flex justify-between text-xs font-button font-extrabold text-[#0F172A]">
                        <span>Occupancy Capacity:</span>
                        <span className="font-number text-sm font-black text-[#0F172A]">{occ} / {cap} ({occupancyPct}%)</span>
                      </div>
                      
                      <div className="w-full bg-[#F4F8F6] h-2.5 rounded-full overflow-hidden border border-[#E2E8F0]">
                        <div 
                          className={`h-full ${occupancyPct > 85 ? "bg-[#DC2626]" : "bg-[#0D9488]"}`}
                          style={{ width: `${occupancyPct}%` }}
                        />
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#E2E8F0] text-xs font-body text-[#64748B] flex items-center justify-between">
                      <span>Manager: <strong className="font-button font-bold text-[#0F172A]">{shl.contactPerson || "Officer Incharge"}</strong></span>
                      <span className="font-tech text-[#0F172A] font-semibold">{shl.contactPhone || "+91 94477 12345"}</span>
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

      {/* REGISTER SHELTER MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-[#E2E8F0] relative">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
              <div className="flex items-center gap-2.5">
                <Building2 className="w-6 h-6 text-[#0D9488]" />
                <h3 className="text-lg font-heading font-extrabold text-[#0F172A]">Register Government Relief Camp</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1.5 text-[#64748B] hover:text-[#0F172A] hover:bg-[#F4F8F6] rounded-full transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddShelter} className="space-y-4">
              <div>
                <label className="block text-xs font-button font-extrabold text-[#0F172A] uppercase mb-1">Relief Shelter Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. St. Joseph Higher Secondary School Relief Camp"
                  className="w-full px-4 py-3 rounded-2xl border border-[#E2E8F0] text-xs sm:text-sm font-body text-[#0F172A] bg-white placeholder:text-[#94A3B8] focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-button font-extrabold text-[#0F172A] uppercase mb-1">Total Capacity</label>
                  <input
                    type="number"
                    min={10}
                    value={capacity}
                    onChange={(e) => setCapacity(parseInt(e.target.value) || 100)}
                    className="w-full px-4 py-3 rounded-2xl border border-[#E2E8F0] text-xs sm:text-sm font-body text-[#0F172A] bg-white focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-button font-extrabold text-[#0F172A] uppercase mb-1">Current Occupants</label>
                  <input
                    type="number"
                    min={0}
                    value={currentOccupancy}
                    onChange={(e) => setCurrentOccupancy(parseInt(e.target.value) || 0)}
                    className="w-full px-4 py-3 rounded-2xl border border-[#E2E8F0] text-xs sm:text-sm font-body text-[#0F172A] bg-white focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none"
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
                  placeholder="e.g. Meppadi Road, Wayanad, Kerala"
                  className="w-full px-4 py-3 rounded-2xl border border-[#E2E8F0] text-xs sm:text-sm font-body text-[#0F172A] bg-white placeholder:text-[#94A3B8] focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-button font-extrabold text-[#0F172A] uppercase mb-1">Manager Name</label>
                  <input
                    type="text"
                    required
                    value={contactPerson}
                    onChange={(e) => setContactPerson(e.target.value)}
                    placeholder="e.g. Tehsildar Thomas"
                    className="w-full px-4 py-3 rounded-2xl border border-[#E2E8F0] text-xs sm:text-sm font-body text-[#0F172A] bg-white placeholder:text-[#94A3B8] focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-button font-extrabold text-[#0F172A] uppercase mb-1">Contact Phone</label>
                  <input
                    type="text"
                    required
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="e.g. +91 94477 12345"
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
                  disabled={isSubmitting}
                  className="px-6 py-2.5 rounded-full bg-[#0D9488] text-white font-button font-extrabold text-xs hover:bg-[#0F766E] active:scale-98 transition-all cursor-pointer shadow-xs flex items-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>Registering...</span>
                    </>
                  ) : (
                    <span>Register Relief Camp</span>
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
