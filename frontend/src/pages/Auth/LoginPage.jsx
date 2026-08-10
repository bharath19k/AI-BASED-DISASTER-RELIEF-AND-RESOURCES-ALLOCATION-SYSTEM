import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { ReliefOpsLogo } from "../../components/ReliefOpsLogo";
import { 
  ShieldCheck, 
  AlertCircle, 
  ArrowRight, 
  Eye, 
  EyeOff, 
  Lock, 
  Mail, 
  Loader2, 
  Clock, 
  Users, 
  Shield 
} from "lucide-react";

export const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const executeLogin = async (loginEmail, loginPassword) => {
    const finalEmail = (loginEmail || "").trim();
    const finalPassword = (loginPassword || "").trim();

    if (!finalEmail || !finalPassword) {
      setError("Invalid Email or Password");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const user = await login(finalEmail, finalPassword);
      const userRole = (user?.role || "").toUpperCase();
      if (userRole === "CITIZEN") navigate("/citizen/dashboard");
      else if (userRole === "VOLUNTEER") navigate("/volunteer/dashboard");
      else if (userRole === "NGO") navigate("/ngo/dashboard");
      else if (userRole === "FIELD_OFFICER" || userRole === "COORDINATOR") navigate("/officer/dashboard");
      else if (userRole === "ADMIN") navigate("/admin/dashboard");
      else navigate("/dashboard");
    } catch (err) {
      const backendMessage =
        err.response?.data?.message ||
        (typeof err.response?.data === "string" ? err.response.data : null) ||
        err.message ||
        "Invalid Email or Password";
      setError(backendMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executeLogin(email, password);
  };

  return (
    <div className="min-h-screen bg-mixture-canvas flex flex-col justify-between font-body text-[#0F172A]">
      
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-screen">
        
        {/* LEFT COLUMN: EDITORIAL HERO PANEL */}
        <div 
          className="lg:col-span-7 bg-[#0F172A] text-white p-8 sm:p-14 lg:p-20 flex flex-col justify-between relative overflow-hidden"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(15, 23, 42, 0.88) 0%, rgba(15, 118, 110, 0.80) 50%, rgba(13, 148, 136, 0.40) 100%), url('https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=1600&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          {/* Ambient Lighting Accents */}
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#0D9488]/25 blur-[120px] pointer-events-none rounded-full" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#059669]/20 blur-[120px] pointer-events-none rounded-full" />

          {/* Top Logo */}
          <div className="relative z-10">
            <ReliefOpsLogo size="lg" showText={true} theme="dark" />
          </div>

          {/* Main Editorial Headline & Mission Statement */}
          <div className="relative z-10 my-auto py-12 space-y-8 max-w-2xl">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs font-button font-extrabold text-white shadow-sm">
              <ShieldCheck className="w-4 h-4 text-white" />
              <span className="text-white tracking-wide font-tech text-[11px] uppercase">National Disaster Command Access</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-black text-white leading-[0.98] tracking-tight uppercase drop-shadow-md">
              HELP SHOULD <br />
              <span className="text-[#34D399]">NEVER BE</span> <br />
              OUT OF REACH.
            </h1>

            <p className="text-sm sm:text-base text-slate-200 font-body leading-relaxed max-w-lg drop-shadow-sm">
              Uniting citizens, rescue commanders, logistics coordinators, and emergency volunteers on an authenticated real-time geospatial grid.
            </p>

            {/* Operational Telemetry Summary Grid */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-white/20">
              <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 transition-all hover:bg-white/15">
                <div className="flex items-center gap-1.5 text-slate-300 text-[10px] font-tech uppercase mb-1">
                  <Clock className="w-3.5 h-3.5 text-[#34D399]" />
                  <span>Response</span>
                </div>
                <span className="text-xl sm:text-2xl font-number font-bold text-[#34D399]">&lt; 4.2 Mins</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 transition-all hover:bg-white/15">
                <div className="flex items-center gap-1.5 text-slate-300 text-[10px] font-tech uppercase mb-1">
                  <Users className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>Rescuers</span>
                </div>
                <span className="text-xl sm:text-2xl font-number font-bold text-[#38BDF8]">1,280+</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 transition-all hover:bg-white/15">
                <div className="flex items-center gap-1.5 text-slate-300 text-[10px] font-tech uppercase mb-1">
                  <Shield className="w-3.5 h-3.5 text-white" />
                  <span>Protocol</span>
                </div>
                <span className="text-xl sm:text-2xl font-number font-bold text-white">TLS 1.3</span>
              </div>
            </div>
          </div>

          {/* Bottom Security Footer */}
          <div className="relative z-10 pt-6 flex items-center justify-between text-xs font-tech text-slate-300 border-t border-white/15">
            <span>NDMA Authorized Portal Protocol</span>
            <span>24x7 Command Operations</span>
          </div>

        </div>

        {/* RIGHT COLUMN: AUTHENTICATION FORM PANEL */}
        <div className="lg:col-span-5 bg-mixture-canvas p-8 sm:p-14 lg:p-20 flex flex-col justify-center">
          <div className="max-w-md mx-auto w-full space-y-8 bg-white p-8 sm:p-10 rounded-3xl border border-[#E2E8F0] shadow-xl">
            
            <div className="space-y-2">
              <span className="text-xs font-tech font-bold uppercase tracking-wider text-[#0D9488]">
                AUTHENTICATION GATEWAY
              </span>
              <h2 className="text-3xl font-display font-extrabold text-[#0F172A] tracking-tight">
                Sign In to Platform
              </h2>
              <p className="text-xs text-[#64748B] font-body leading-relaxed">
                Enter your government-verified email credentials to access your assigned emergency operational command post.
              </p>
            </div>

            {error && (
              <div className="p-4 rounded-2xl bg-[#DC2626]/10 border border-[#DC2626]/30 text-[#DC2626] text-xs font-button font-bold flex items-center gap-2.5 animate-in fade-in">
                <AlertCircle className="w-4.5 h-4.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-button font-bold text-[#0F172A] uppercase mb-2">
                  Official Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#64748B]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3.5 rounded-2xl border border-[#E2E8F0] text-xs font-body text-[#0F172A] bg-white placeholder:text-[#94A3B8] placeholder:font-normal focus:outline-none focus:ring-4 focus:ring-[#0D9488]/15 focus:border-[#0D9488] shadow-2xs transition-all duration-200"
                    placeholder="citizen@reliefops.gov.in"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-button font-bold text-[#0F172A] uppercase">
                    Account Password
                  </label>
                  <Link to="/auth/forgot-password" className="text-xs font-button font-bold text-[#0D9488] hover:text-[#0F766E] hover:underline transition-colors">
                    Forgot Password?
                  </Link>
                </div>
                
                {/* Password Field with Single Eye Toggle */}
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#64748B]">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-11 py-3.5 rounded-2xl border border-[#E2E8F0] text-xs font-body text-[#0F172A] bg-white placeholder:text-[#94A3B8] placeholder:font-normal focus:outline-none focus:ring-4 focus:ring-[#0D9488]/15 focus:border-[#0D9488] shadow-2xs transition-all duration-200"
                    placeholder="••••••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A] focus:outline-none p-1.5 rounded-full hover:bg-[#F4F8F6] transition-all cursor-pointer"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 rounded-full bg-[#0D9488] text-white font-button font-extrabold text-xs shadow-md hover:bg-[#0F766E] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 text-white animate-spin" />
                    <span>Authenticating Session...</span>
                  </>
                ) : (
                  <>
                    <span>Authorize Emergency Sign In</span>
                    <ArrowRight className="w-4 h-4 text-white" />
                  </>
                )}
              </button>
            </form>

            <div className="pt-2 text-center text-xs font-body text-[#64748B]">
              Don't have an emergency responder account?{" "}
              <Link to="/auth/register" className="font-button font-bold text-[#0D9488] hover:text-[#0F766E] hover:underline transition-colors">
                Register Verified Profile
              </Link>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
