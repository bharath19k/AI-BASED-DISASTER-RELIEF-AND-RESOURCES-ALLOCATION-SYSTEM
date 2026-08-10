import React from "react";
import { useLive } from "../context/LiveContext";
import { FileText, Download, Activity, CheckCircle2, BarChart2 } from "lucide-react";

export const ReportsPage = () => {
  const { disasters = [], requests = [], resources = [], shelters = [] } = useLive();

  const handleExportData = (format) => {
    const payload = JSON.stringify({ disasters, requests, resources, shelters }, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `RELIEFOPS_SYSTEM_REPORT_${Date.now()}.${format}`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-mixture-canvas py-8 px-4 sm:px-6 lg:px-8 font-body text-[#0F172A]">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Disaster Photography Background Overlay Hero Banner Card */}
        <div className="bg-disaster-overlay-dark text-white rounded-3xl p-8 sm:p-10 border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
          <div className="space-y-3 max-w-xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-button font-extrabold text-white">
              <FileText className="w-4 h-4 text-[#0D9488]" />
              <span>NATIONAL AUDIT & ANALYTICS REPORTS</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-display font-black text-white tracking-tight leading-tight">
              System Audit & Incident Reports
            </h1>
            <p className="text-sm sm:text-base text-slate-200 font-body leading-relaxed max-w-xl">
              Export verified disaster logs, casualty statistics, and logistics supply trail for government records.
            </p>
          </div>

          <div className="flex items-center gap-3 relative z-10">
            <button
              onClick={() => handleExportData("json")}
              className="px-6 py-3.5 rounded-full bg-[#0D9488] text-white font-button font-extrabold text-sm shadow-md hover:bg-[#0F766E] hover:scale-[1.02] active:scale-98 transition-all flex items-center gap-2.5 cursor-pointer whitespace-nowrap"
            >
              <Download className="w-5 h-5" />
              <span>Export Master JSON</span>
            </button>
          </div>
        </div>

        {/* Audit Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="editorial-card p-6 space-y-2 hover-lift border border-[#E2E8F0]">
            <span className="text-[10px] font-tech uppercase text-[#64748B] block font-bold">Logged Incidents</span>
            <span className="text-3xl font-number font-black text-[#0F172A]">{disasters.length}</span>
            <p className="text-xs text-[#64748B] font-body">Verified satellite zones</p>
          </div>

          <div className="editorial-card p-6 space-y-2 hover-lift border border-[#E2E8F0]">
            <span className="text-[10px] font-tech uppercase text-[#64748B] block font-bold">Citizen SOS Calls</span>
            <span className="text-3xl font-number font-black text-[#DC2626]">{requests.length}</span>
            <p className="text-xs text-[#64748B] font-body">Distress signals logged</p>
          </div>

          <div className="editorial-card p-6 space-y-2 hover-lift border border-[#E2E8F0]">
            <span className="text-[10px] font-tech uppercase text-[#64748B] block font-bold">Logistics Stock Items</span>
            <span className="text-3xl font-number font-black text-[#0D9488]">{resources.length}</span>
            <p className="text-xs text-[#64748B] font-body">Warehouse stock types</p>
          </div>

          <div className="editorial-card p-6 space-y-2 hover-lift border border-[#E2E8F0]">
            <span className="text-[10px] font-tech uppercase text-[#64748B] block font-bold">Active Relief Camps</span>
            <span className="text-3xl font-number font-black text-[#0284C7]">{shelters.length}</span>
            <p className="text-xs text-[#64748B] font-body">Registered shelters</p>
          </div>
        </div>

      </div>
    </div>
  );
};
