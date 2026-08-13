import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useLive } from "../../context/LiveContext";
import Pagination from "../../components/Pagination";
import { 
  Users, 
  MapPin, 
  CheckCircle2, 
  Navigation, 
  Phone, 
  Clock, 
  ShieldAlert, 
  Activity,
  Loader2
} from "lucide-react";

export const VolunteerDashboard = () => {
  const { user } = useAuth();
  const { requests = [], updateRequestStatus } = useLive();

  const [availability, setAvailability] = useState("AVAILABLE");
  const [missionStatusMap, setMissionStatusMap] = useState({}); // { [reqId]: 'accepting' | 'completing' | 'accepted' | 'completed' }
  const [toastMessage, setToastMessage] = useState("");
  const [pageMissions, setPageMissions] = useState(1);
  const [pagePending, setPagePending] = useState(1);

  const pendingRequests = (requests || []).filter((r) => r.status === "PENDING");
  const myMissions = (requests || []).filter((r) => r.assignedVolunteerId === user?.id || r.assignedVolunteerName === user?.name || r.status === "DISPATCHED");

  const itemsPerPage = 4;
  const totalMissionsPages = Math.ceil(myMissions.length / itemsPerPage);
  const totalPendingPages = Math.ceil(pendingRequests.length / itemsPerPage);

  const paginatedMissions = myMissions.slice((pageMissions - 1) * itemsPerPage, pageMissions * itemsPerPage);
  const paginatedPending = pendingRequests.slice((pagePending - 1) * itemsPerPage, pagePending * itemsPerPage);

  const handleAcceptMission = async (requestId) => {
    if (missionStatusMap[requestId] === 'accepting') return;

    setMissionStatusMap(prev => ({ ...prev, [requestId]: 'accepting' }));
    try {
      await updateRequestStatus(requestId, "DISPATCHED", user?.id, user?.name);
      setMissionStatusMap(prev => ({ ...prev, [requestId]: 'accepted' }));
      setAvailability("ON_MISSION");
      setToastMessage("Mission accepted! Navigation details locked on your live GPS map.");

      setTimeout(() => setToastMessage(""), 4000);
    } catch (err) {
      setMissionStatusMap(prev => ({ ...prev, [requestId]: null }));
      setToastMessage("Error accepting mission: " + (err.message || "Server error"));
      setTimeout(() => setToastMessage(""), 4000);
    }
  };

  const handleCompleteMission = async (requestId) => {
    if (missionStatusMap[requestId] === 'completing') return;

    setMissionStatusMap(prev => ({ ...prev, [requestId]: 'completing' }));
    try {
      await updateRequestStatus(requestId, "RESOLVED", user?.id, user?.name);
      setMissionStatusMap(prev => ({ ...prev, [requestId]: 'completed' }));
      setAvailability("AVAILABLE");
      setToastMessage("Mission marked RESOLVED! Ground operational report logged.");

      setTimeout(() => setToastMessage(""), 4000);
    } catch (err) {
      setMissionStatusMap(prev => ({ ...prev, [requestId]: null }));
      setToastMessage("Error completing mission: " + (err.message || "Server error"));
      setTimeout(() => setToastMessage(""), 4000);
    }
  };

  return (
    <div className="min-h-screen bg-mixture-canvas py-8 px-4 sm:px-6 lg:px-8 font-body text-[#0F172A]">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Disaster Photography Background Overlay Hero Banner Card */}
        <div className="bg-disaster-overlay-dark text-white rounded-3xl p-8 sm:p-10 border border-white/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
          <div className="space-y-3 max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-button font-extrabold text-white">
              <Users className="w-4 h-4 text-[#0D9488]" />
              <span>RAPID RESPONSE VOLUNTEER CADRE</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-display font-black text-white tracking-tight leading-tight">
              Field Command • {user?.name || "Volunteer Officer"}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 font-body leading-relaxed max-w-xl">
              Accept field rescue missions, update ground operational status, and coordinate rescue team movements in real time.
            </p>
          </div>

          <div className="px-4 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center gap-2.5 text-xs font-tech font-extrabold text-white relative z-10">
            <span className={`w-2.5 h-2.5 rounded-full ${availability === "AVAILABLE" ? "bg-[#059669] animate-ping" : "bg-[#F59E0B]"}`} />
            <span>Status: {availability}</span>
          </div>
        </div>

        {/* Non-blocking Toast Banner */}
        {toastMessage && (
          <div className="p-4 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] text-xs font-button font-extrabold flex items-center gap-2.5 shadow-xs animate-in fade-in">
            <CheckCircle2 className="w-4.5 h-4.5 shrink-0 text-[#059669]" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Active Missions */}
          <div className="lg:col-span-6 editorial-card p-6 sm:p-8 space-y-5 border border-[#E2E8F0]">
            <h3 className="text-lg font-heading font-black text-[#0F172A]">My Assigned Field Missions</h3>
            
            {myMissions.length === 0 ? (
              <p className="text-xs text-[#64748B] font-body py-2">No active mission assigned to your handle. Accept a pending dispatch below.</p>
            ) : (
              <>
                <div className="space-y-3">
                  {paginatedMissions.map((m) => {
                    const mState = missionStatusMap[m.id];
                    return (
                      <div key={m.id} className="p-4 rounded-2xl bg-[#F8FAF9] border border-[#E2E8F0] space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="px-3 py-1 rounded-full text-[10px] font-button font-extrabold uppercase bg-[#E6F4F1] text-[#0D9488] border border-[#B2E2D8]">
                            {m.category}
                          </span>
                          <span className="text-xs font-button font-extrabold text-[#059669]">{m.status}</span>
                        </div>
                        <h4 className="text-sm font-heading font-black text-[#0F172A]">{m.title}</h4>
                        <p className="text-xs text-[#64748B] font-body">{m.address}</p>
                        
                        {m.status !== "RESOLVED" && (
                          <button
                            onClick={() => handleCompleteMission(m.id)}
                            disabled={mState === 'completing' || mState === 'completed'}
                            className={`w-full py-3 rounded-full font-button font-extrabold text-xs transition-all cursor-pointer shadow-xs flex items-center justify-center gap-2 ${
                              mState === 'completed' || m.status === 'RESOLVED'
                                ? "bg-[#059669] text-white"
                                : mState === 'completing'
                                ? "bg-[#059669]/70 text-white cursor-wait"
                                : "bg-[#059669] hover:bg-[#047857] text-white"
                            }`}
                          >
                            {mState === 'completing' ? (
                              <>
                                <Loader2 className="w-4 h-4 text-white animate-spin" />
                                <span>Resolving Mission...</span>
                              </>
                            ) : mState === 'completed' || m.status === 'RESOLVED' ? (
                              <>
                                <CheckCircle2 className="w-4 h-4 text-white" />
                                <span>✓ Mission Resolved</span>
                              </>
                            ) : (
                              <span>✓ Mark Rescue Mission Complete</span>
                            )}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
                <Pagination
                  currentPage={pageMissions}
                  totalPages={totalMissionsPages}
                  onPageChange={setPageMissions}
                />
              </>
            )}
          </div>

          {/* Pending Triage Feed */}
          <div className="lg:col-span-6 editorial-card p-6 sm:p-8 space-y-5 border border-[#E2E8F0]">
            <h3 className="text-lg font-heading font-black text-[#0F172A]">Pending Dispatch Feed</h3>
            
            {pendingRequests.length === 0 ? (
              <p className="text-xs text-[#64748B] font-body py-2">No pending dispatch requests requiring assignment.</p>
            ) : (
              <>
                <div className="space-y-3">
                  {paginatedPending.map((r) => {
                    const rState = missionStatusMap[r.id];
                    return (
                      <div key={r.id} className="p-4 rounded-2xl bg-[#F8FAF9] border border-[#E2E8F0] space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-button font-extrabold text-[#DC2626] uppercase">{r.severity} • {r.category}</span>
                          <span className="text-[10px] font-tech text-[#64748B] font-bold">ID: {r.id}</span>
                        </div>
                        <h4 className="text-sm font-heading font-black text-[#0F172A]">{r.title}</h4>
                        <p className="text-xs text-[#64748B] font-body line-clamp-1">{r.address}</p>
                        
                        <button
                          onClick={() => handleAcceptMission(r.id)}
                          disabled={rState === 'accepting' || rState === 'accepted'}
                          className={`w-full py-3 rounded-full font-button font-extrabold text-xs transition-all cursor-pointer shadow-xs flex items-center justify-center gap-2 ${
                            rState === 'accepted'
                              ? "bg-[#059669] text-white"
                              : rState === 'accepting'
                              ? "bg-[#0F172A]/70 text-white cursor-wait"
                              : "bg-[#0F172A] hover:bg-[#1E293B] text-white"
                          }`}
                        >
                          {rState === 'accepting' ? (
                            <>
                              <Loader2 className="w-4 h-4 text-white animate-spin" />
                              <span>Accepting Mission...</span>
                            </>
                          ) : rState === 'accepted' ? (
                            <>
                              <CheckCircle2 className="w-4 h-4 text-white" />
                              <span>✓ Mission Accepted</span>
                            </>
                          ) : (
                            <span>Accept Field Mission</span>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
                <Pagination
                  currentPage={pagePending}
                  totalPages={totalPendingPages}
                  onPageChange={setPagePending}
                />
              </>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
