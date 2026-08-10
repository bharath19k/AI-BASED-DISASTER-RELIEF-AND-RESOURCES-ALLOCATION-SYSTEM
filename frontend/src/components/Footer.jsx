import React from "react";
import { Link } from "react-router-dom";
import { ReliefOpsLogo } from "./ReliefOpsLogo";
import { ShieldAlert, Globe, PhoneCall, Mail, ExternalLink } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-[#1F2937] text-[#9CA3AF] border-t border-[#374151] pt-12 pb-8 font-['Inter',sans-serif]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-3 md:col-span-1">
            <ReliefOpsLogo size="md" showText={true} theme="dark" />
            <p className="text-[13px] text-[#9CA3AF] leading-relaxed">
              Intelligent Disaster Relief Resource Allocation System uniting citizens, field commanders, rescue volunteers, and logistics coordinators on a single real-time geospatial grid.
            </p>
          </div>

          <div>
            <h4 className="text-[13px] font-semibold text-white uppercase tracking-wider mb-3">
              National Emergency Portals
            </h4>
            <ul className="space-y-2 text-[14px] text-slate-300 font-medium">
              <li><Link to="/map" className="hover:text-white transition-colors">Disaster GIS Command Map</Link></li>
              <li><Link to="/requests" className="hover:text-white transition-colors">Citizen SOS Dispatch Board</Link></li>
              <li><Link to="/ai-prediction" className="hover:text-white transition-colors">Risk & Demand Forecast</Link></li>
              <li><Link to="/resources" className="hover:text-white transition-colors">Logistics Stock Inventory</Link></li>
              <li><Link to="/shelters" className="hover:text-white transition-colors">Relief Camps Directory</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[13px] font-semibold text-white uppercase tracking-wider mb-3">
              Government Helplines 24x7
            </h4>
            <ul className="space-y-2 text-[14px] text-slate-300">
              <li className="flex items-center gap-2"><PhoneCall className="w-4 h-4 text-[#D32F2F]" /> <span>NDMA National: 1078</span></li>
              <li className="flex items-center gap-2"><PhoneCall className="w-4 h-4 text-[#D32F2F]" /> <span>NDRF Rescue: 011-24363260</span></li>
              <li className="flex items-center gap-2"><PhoneCall className="w-4 h-4 text-[#D32F2F]" /> <span>State Emergency: 1070</span></li>
              <li className="flex items-center gap-2"><PhoneCall className="w-4 h-4 text-[#D32F2F]" /> <span>Ambulance Control: 108 / 102</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[13px] font-semibold text-white uppercase tracking-wider mb-3">
              System Telemetry & Security
            </h4>
            <div className="p-4 rounded-[6px] bg-[#111827] border border-[#374151] space-y-2 text-[13px]">
              <div className="flex items-center justify-between">
                <span className="text-[#9CA3AF]">Security Level</span>
                <span className="text-[#2E7D32] font-semibold">Government-Grade</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#9CA3AF]">System Encryption</span>
                <span className="text-[#38BDF8]">JWT / TLS 1.3</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#9CA3AF]">Prediction Engine</span>
                <span className="text-[#F59E0B]">Decision Support v2.5</span>
              </div>
            </div>
          </div>

        </div>

        <div className="pt-6 border-t border-[#374151] flex flex-col sm:flex-row items-center justify-between text-[13px] text-[#9CA3AF] gap-4">
          <p>© 2026 RELIEFOPS National Disaster Relief Grid. Official Government Operations.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-white transition-colors cursor-pointer">Privacy Directive</span>
            <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
            <span className="hover:text-white transition-colors cursor-pointer">Audit Protocol</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
