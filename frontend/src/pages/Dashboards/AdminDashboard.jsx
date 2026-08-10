import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useLive } from "../../context/LiveContext";
import { 
  ShieldCheck, 
  ShieldAlert,
  Activity, 
  Users, 
  Cpu, 
  FileText, 
  Download, 
  RefreshCw, 
  Server, 
  Database,
  Radio,
  CheckCircle2
} from "lucide-react";

export const AdminDashboard = () => {
  const { user } = useAuth();
  const { 
    disasters = [], 
    requests = [], 
    resources = [], 
    shelters = [], 
    isLiveConnected, 
    syncExternalDisasters, 
    auditLogs = [] 
  } = useLive();

  const [toastMsg, setToastMsg] = useState("");

  const handleExportData = (type) => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ disasters, requests, resources, shelters, auditLogs }, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `RELIEFOPS_SYSTEM_EXPORT_${Date.now()}.${type === "json" ? "json" : "txt"}`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    setToastMsg(`RELIEFOPS ${type.toUpperCase()} Master Data Export Initiated! File saved to downloads.`);
    setTimeout(() => setToastMsg(""), 4000);
  };

  const handleSyncFeeds = async () => {
    try {
      await syncExternalDisasters();
      setToastMsg("Satellite GIS disaster feeds synchronized successfully.");
      setTimeout(() => setToastMsg(""), 4000);
    } catch (err) {
      setToastMsg("Feed sync error: " + (err.message || "Server error"));
      setTimeout(() => setToastMsg(""), 4000);
    }
  };

  return (
    <div className="min-h-screen bg-mixture-canvas py-8 px-4 sm:px-6 lg:px-8 font-body text-[#0F172A]">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Disaster Photography Background Overlay Hero Banner Card */}
        <div className="bg-disaster-overlay-dark text-white rounded-3xl p-8 sm:p-10 border border-white/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
          <div className="space-y-3 max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-button font-extrabold text-white">
              <ShieldCheck className="w-4 h-4 text-[#0D9488]" />
              <span>NATIONAL EMERGENCY OPERATIONS CENTER (NEOC)</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-display font-black text-white tracking-tight leading-tight">
              NEOC Master Command • {user?.name || "Administrator"}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 font-body leading-relaxed max-w-xl">
              System-wide incident telemetry, server health, RBAC security oversight, and automated disaster relief logistics dispatch.
            </p>
          </div>

          <div className="flex items-center gap-3 relative z-10">
            <button
              onClick={handleSyncFeeds}
              className="px-5 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-button font-extrabold text-xs hover:bg-white/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4 text-[#38BDF8]" />
              <span>Sync Satellite Feeds</span>
            </button>

            <button
              onClick={() => handleExportData("json")}
              className="px-6 py-3 rounded-full bg-[#0D9488] text-white font-button font-extrabold text-xs hover:bg-[#0F766E] transition-all flex items-center gap-2 cursor-pointer shadow-md"
            >
              <Download className="w-4 h-4" />
              <span>Export Audit Log</span>
            </button>
          </div>
        </div>

        {/* Non-blocking Toast Banner */}
        {toastMsg && (
          <div className="p-4 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] text-xs font-button font-extrabold flex items-center gap-2.5 shadow-xs animate-in fade-in">
            <CheckCircle2 className="w-4.5 h-4.5 shrink-0 text-[#059669]" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* Master Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="editorial-card p-6 space-y-2 hover-lift border border-[#E2E8F0]">
            <span className="text-[10px] font-tech uppercase text-[#64748B] block font-bold">Active Disasters</span>
            <span className="text-3xl font-number font-black text-[#DC2626]">{disasters.length}</span>
            <p className="text-xs text-[#64748B] font-body">Live hazard zones</p>
          </div>

          <div className="editorial-card p-6 space-y-2 hover-lift border border-[#E2E8F0]">
            <span className="text-[10px] font-tech uppercase text-[#64748B] block font-bold">Emergency SOS Calls</span>
            <span className="text-3xl font-number font-black text-[#D97706]">{requests.length}</span>
            <p className="text-xs text-[#64748B] font-body">In triage & dispatch</p>
          </div>

          <div className="editorial-card p-6 space-y-2 hover-lift border border-[#E2E8F0]">
            <span className="text-[10px] font-tech uppercase text-[#64748B] block font-bold">Relief Supply Stock</span>
            <span className="text-3xl font-number font-black text-[#0D9488]">{resources.length}</span>
            <p className="text-xs text-[#64748B] font-body">Inventory warehouses</p>
          </div>

          <div className="editorial-card p-6 space-y-2 hover-lift border border-[#E2E8F0]">
            <span className="text-[10px] font-tech uppercase text-[#64748B] block font-bold">Government Camps</span>
            <span className="text-3xl font-number font-black text-[#0F172A]">{shelters.length}</span>
            <p className="text-xs text-[#64748B] font-body">Active relief shelters</p>
          </div>
        </div>

        {/* Audit Trail Panel */}
        <div className="editorial-card p-6 sm:p-8 space-y-5 border border-[#E2E8F0]">
          <h3 className="text-lg font-heading font-black text-[#0F172A]">Real-Time Operational Audit Trail</h3>
          <div className="space-y-3">
            {auditLogs.map((log) => (
              <div key={log.id} className="p-4 rounded-2xl bg-[#F8FAF9] border border-[#E2E8F0] flex items-center justify-between gap-4 text-xs font-body">
                <div>
                  <span className="font-tech text-[10px] font-bold text-[#0D9488] block uppercase">{log.action} • {log.entity}</span>
                  <p className="font-heading font-extrabold text-[#0F172A] mt-0.5">{log.details}</p>
                  <span className="text-[#64748B] text-xs block mt-0.5">By: {log.performedBy}</span>
                </div>
                <span className="font-tech text-[10px] text-[#64748B] font-bold shrink-0">
                  {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
