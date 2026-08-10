import React from "react";
import { Link } from "react-router-dom";
import { ShieldAlert, ArrowLeft } from "lucide-react";

export const AccessDeniedPage = () => {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111827] flex items-center justify-center p-4 font-body">
      <div className="max-w-md w-full editorial-card p-8 sm:p-10 rounded-3xl text-center space-y-6">
        <div className="inline-flex p-4 rounded-2xl bg-[#DC2626]/10 text-[#DC2626] mb-2 animate-bounce">
          <ShieldAlert className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-tech text-[#DC2626] uppercase font-bold tracking-wider">
            RBAC PERMISSION RESTRICTION
          </span>
          <h2 className="text-3xl font-display font-extrabold text-[#111827]">
            Access Restricted
          </h2>
          <p className="text-xs text-[#64748B] font-body leading-relaxed">
            Your authenticated user role does not possess government authorization clearance for this specific operational sector.
          </p>
        </div>

        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#2563EB] text-white font-button font-extrabold text-xs shadow-md hover:bg-[#1D4ED8] transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to My Authorized Command Post</span>
        </Link>
      </div>
    </div>
  );
};
