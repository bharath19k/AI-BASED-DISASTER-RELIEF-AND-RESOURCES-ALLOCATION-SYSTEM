import React from "react";
import { useLive } from "../context/LiveContext";
import { DisasterMap } from "../components/Map/DisasterMap";
import { MapPin, ShieldAlert, Building2, Package, Users } from "lucide-react";

export const EmergencyMapPage = () => {
  const { 
    disasters = [], 
    shelters = [], 
    requests = [], 
    resources = [], 
    volunteers = [] 
  } = useLive();

  return (
    <div className="min-h-screen bg-mixture-canvas py-8 px-4 sm:px-6 lg:px-8 font-body text-[#0F172A]">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Disaster Photography Background Overlay Hero Banner Card */}
        <div className="bg-disaster-overlay-dark text-white rounded-3xl p-8 sm:p-10 border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
          <div className="space-y-3 max-w-xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-button font-extrabold text-white">
              <MapPin className="w-4 h-4 text-[#0D9488]" />
              <span>NATIONAL GEOSPATIAL COMMAND • LIVE GIS</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-display font-black text-white tracking-tight leading-tight">
              Real-Time Geospatial Disaster Map
            </h1>
            <p className="text-sm sm:text-base text-slate-200 font-body leading-relaxed max-w-xl">
              Interactive OpenStreetMap tiles featuring live disaster polygons, citizen SOS coordinates, relief camp capacities, and volunteer GPS trackers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-button font-extrabold text-white relative z-10">
            <span className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-red-400" />
              <span className="font-number font-black text-white text-sm">{disasters.length}</span> Active Disasters
            </span>
            <span className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-400" />
              <span className="font-number font-black text-white text-sm">{requests.length}</span> Open SOS Calls
            </span>
            <span className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#0D9488]" />
              <span className="font-number font-black text-white text-sm">{shelters.length}</span> Relief Camps
            </span>
          </div>
        </div>

        {/* Fullsize Disaster Map Container */}
        <div className="editorial-card p-3 shadow-xl border border-[#E2E8F0] overflow-hidden min-h-[600px] h-[72vh]">
          <DisasterMap
            disasters={disasters}
            shelters={shelters}
            requests={requests}
            resources={resources}
            volunteers={volunteers}
            center={[11.605, 76.083]}
            zoom={9}
          />
        </div>

      </div>
    </div>
  );
};
