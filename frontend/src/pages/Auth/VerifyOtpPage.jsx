import React, { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { ReliefOpsLogo } from "../../components/ReliefOpsLogo";
import { KeyRound, AlertCircle, ArrowRight } from "lucide-react";

export const VerifyOtpPage = () => {
  const [searchParams] = useSearchParams();
  const email = searchParams.get("email") || "";
  const { verifyOtp } = useAuth();
  const navigate = useNavigate();

  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleVerify = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const user = await verifyOtp(email, otp);
      if (user.role === "CITIZEN") navigate("/citizen/dashboard");
      else if (user.role === "VOLUNTEER") navigate("/volunteer/dashboard");
      else if (user.role === "NGO") navigate("/ngo/dashboard");
      else if (user.role === "FIELD_OFFICER" || user.role === "COORDINATOR") navigate("/officer/dashboard");
      else if (user.role === "ADMIN") navigate("/admin/dashboard");
      else navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Invalid OTP Code. Please re-enter.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center p-4 font-body text-[#111827]">
      <div className="max-w-md w-full editorial-card p-8 sm:p-10 space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex p-3 rounded-2xl bg-[#2563EB]/10 text-[#2563EB] mb-2">
            <KeyRound className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-display font-extrabold text-[#111827]">
            Verify Email OTP Code
          </h2>
          <p className="text-xs text-[#64748B]">
            Enter the 6-digit verification code sent to <strong className="text-[#111827] font-tech">{email}</strong>.
          </p>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-[#DC2626]/10 border border-[#DC2626]/30 text-[#DC2626] text-xs font-heading font-bold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleVerify} className="space-y-4">
          <div>
            <label className="block text-xs font-heading font-bold text-[#111827] uppercase mb-1.5 text-center">
              6-Digit Security PIN
            </label>
            <input
              type="text"
              maxLength={6}
              required
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full text-center tracking-[12px] font-tech text-2xl font-extrabold px-4 py-3 rounded-xl border border-[#E5E7EB] text-[#111827] bg-white focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB] focus:outline-none shadow-xs transition-all"
              placeholder="123456"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 rounded-2xl bg-[#2563EB] text-white font-button font-extrabold text-xs shadow-md hover:bg-[#1D4ED8] active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            {isLoading ? "Verifying PIN..." : "Confirm & Access Dashboard"}
            <ArrowRight className="w-4 h-4 text-white" />
          </button>
        </form>
      </div>
    </div>
  );
};
