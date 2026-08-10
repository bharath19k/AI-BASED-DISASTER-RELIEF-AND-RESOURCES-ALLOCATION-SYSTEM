import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Key, AlertCircle, CheckCircle2, ArrowRight } from "lucide-react";

export const ForgotPasswordPage = () => {
  const { forgotPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setMsg("");

    try {
      const res = await forgotPassword(email);
      setMsg(res.message || "Password updated successfully in local session.");
    } catch (err) {
      setError(err.message || "Email address not found.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center p-4 font-body text-[#111827]">
      <div className="max-w-md w-full editorial-card p-8 sm:p-10 space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex p-3 rounded-2xl bg-[#2563EB]/10 text-[#2563EB] mb-2">
            <Key className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-display font-extrabold text-[#111827]">
            Recover Account
          </h2>
          <p className="text-xs text-[#64748B]">
            Enter your registered email to simulate a password reset locally.
          </p>
        </div>

        {msg && (
          <div className="p-3.5 rounded-xl bg-[#10B981]/10 border border-[#10B981]/30 text-[#10B981] text-xs font-heading font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{msg}</span>
          </div>
        )}

        {error && (
          <div className="p-3.5 rounded-xl bg-[#DC2626]/10 border border-[#DC2626]/30 text-[#DC2626] text-xs font-heading font-bold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-button font-bold text-[#111827] uppercase mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-[#E5E7EB] text-xs font-body text-[#111827] bg-white focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB] focus:outline-none shadow-xs transition-all"
              placeholder="name@domain.com"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 rounded-2xl bg-[#2563EB] text-white font-button font-extrabold text-xs shadow-md hover:bg-[#1D4ED8] active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            {isLoading ? "Updating Password..." : "Send Reset Link"}
            <ArrowRight className="w-4 h-4 text-white" />
          </button>
        </form>

        <div className="pt-2 text-center text-xs font-body text-[#64748B]">
          Remember your password?{" "}
          <Link to="/auth/login" className="font-button font-bold text-[#2563EB] hover:underline">
            Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};
