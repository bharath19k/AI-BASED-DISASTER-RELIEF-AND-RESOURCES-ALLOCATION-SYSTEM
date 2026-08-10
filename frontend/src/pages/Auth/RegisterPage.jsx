import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { ReliefOpsLogo } from "../../components/ReliefOpsLogo";
import { ShieldCheck, UserPlus, AlertCircle, ArrowRight, CheckCircle2, Eye, EyeOff } from "lucide-react";
import { ALL_STATES, getDistrictsForState } from "../../data/indiaLocations";

export const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [phone, setPhone] = useState("");
  const [state, setState] = useState("Kerala");
  const [district, setDistrict] = useState("Wayanad");
  const [address, setAddress] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleStateChange = (selectedState) => {
    setState(selectedState);
    const districts = getDistrictsForState(selectedState);
    if (districts.length > 0) setDistrict(districts[0]);
    else setDistrict("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccessMsg("");

    try {
      await register({
        fullName: name,
        email,
        password,
        phone,
        state,
        district,
        address
      });
      setSuccessMsg("Registration Successful! Redirecting to Sign In...");
      setTimeout(() => {
        navigate("/auth/login");
      }, 1200);
    } catch (err) {
      const backendMessage =
        err.response?.data?.message ||
        (typeof err.response?.data === "string" ? err.response.data : null) ||
        err.message ||
        "Registration failed. Check details and retry.";
      setError(backendMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-mixture-canvas flex flex-col justify-between font-body text-[#0F172A]">
      
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-screen">
        
        {/* LEFT COLUMN: EDITORIAL HERO */}
        <div 
          className="lg:col-span-6 bg-[#0F172A] text-white p-8 sm:p-14 lg:p-16 flex flex-col justify-between relative overflow-hidden"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(15, 23, 42, 0.88) 0%, rgba(15, 118, 110, 0.80) 50%, rgba(13, 148, 136, 0.40) 100%), url('https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1600&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="relative z-10">
            <ReliefOpsLogo size="lg" showText={true} theme="dark" />
          </div>

          <div className="relative z-10 my-12 space-y-6 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs font-button font-extrabold text-white shadow-sm">
              <ShieldCheck className="w-4 h-4 text-white" />
              <span className="text-white">Citizen Account Registration</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white leading-[0.98] tracking-tight uppercase drop-shadow-md">
              JOIN THE <br />
              <span className="text-[#34D399]">NATIONAL EMERGENCY</span> <br />
              RESPONSE GRID.
            </h1>

            <p className="text-sm text-slate-200 font-body leading-relaxed">
              Register your citizen profile to report emergency SOS incidents, request disaster relief supplies, and view real-time location alerts.
            </p>
          </div>

          <div className="relative z-10 pt-6 flex items-center justify-between text-xs font-button text-slate-300 border-t border-white/15">
            <span>Verified NDMA Cadre Protocol</span>
            <span>24x7 Operations Grid</span>
          </div>

        </div>

        {/* RIGHT COLUMN: REGISTRATION FORM */}
        <div className="lg:col-span-6 bg-mixture-canvas p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
          <div className="max-w-md mx-auto w-full space-y-6 bg-white p-8 sm:p-10 rounded-3xl border border-[#E2E8F0] shadow-xl">
            
            <div className="space-y-2">
              <span className="text-xs font-button font-extrabold uppercase tracking-wider text-[#0D9488]">
                ACCOUNT ENROLLMENT
              </span>
              <h2 className="text-3xl font-display font-extrabold text-[#0F172A] tracking-tight">
                Register Citizen Profile
              </h2>
              <p className="text-xs text-[#64748B] font-body leading-relaxed">
                Fill in your details below to register your account on the emergency grid.
              </p>
            </div>

            {successMsg && (
              <div className="p-4 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] text-xs font-button font-bold flex items-center gap-2 animate-in fade-in">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            {error && (
              <div className="p-4 rounded-full bg-[#DC2626]/10 border border-[#DC2626]/30 text-[#DC2626] text-xs font-button font-bold flex items-center gap-2 animate-in fade-in">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-button font-bold text-[#0F172A] uppercase mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-2xl border border-[#E2E8F0] text-xs font-body text-[#0F172A] bg-white placeholder:text-[#94A3B8] placeholder:font-normal shadow-2xs focus:ring-4 focus:ring-[#0D9488]/15 focus:border-[#0D9488] focus:outline-none transition-all"
                    placeholder="Priya Nair"
                  />
                </div>

                <div>
                  <label className="block text-xs font-button font-bold text-[#0F172A] uppercase mb-1">Phone Number *</label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-2xl border border-[#E2E8F0] text-xs font-body text-[#0F172A] bg-white placeholder:text-[#94A3B8] placeholder:font-normal shadow-2xs focus:ring-4 focus:ring-[#0D9488]/15 focus:border-[#0D9488] focus:outline-none transition-all"
                    placeholder="9887766554"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-button font-bold text-[#0F172A] uppercase mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-2xl border border-[#E2E8F0] text-xs font-body text-[#0F172A] bg-white placeholder:text-[#94A3B8] placeholder:font-normal shadow-2xs focus:ring-4 focus:ring-[#0D9488]/15 focus:border-[#0D9488] focus:outline-none transition-all"
                  placeholder="name@domain.com"
                />
              </div>

              {/* Password Field with Eye Toggle */}
              <div>
                <label className="block text-xs font-button font-bold text-[#0F172A] uppercase mb-1">Account Password *</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-3.5 pr-10 py-3 rounded-2xl border border-[#E2E8F0] text-xs font-body text-[#0F172A] bg-white placeholder:text-[#94A3B8] placeholder:font-normal shadow-2xs focus:ring-4 focus:ring-[#0D9488]/15 focus:border-[#0D9488] focus:outline-none transition-all"
                    placeholder="••••••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A] focus:outline-none transition-colors p-1.5 rounded-full hover:bg-[#F4F8F6] cursor-pointer"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-button font-bold text-[#0F172A] uppercase mb-1">State Sector</label>
                  <select
                    value={state}
                    onChange={(e) => handleStateChange(e.target.value)}
                    className="w-full px-3 py-3 rounded-2xl border border-[#E2E8F0] text-xs font-body text-[#0F172A] bg-white focus:ring-4 focus:ring-[#0D9488]/15 focus:border-[#0D9488] focus:outline-none transition-all cursor-pointer"
                  >
                    {ALL_STATES.map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-button font-bold text-[#0F172A] uppercase mb-1">District</label>
                  <select
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full px-3 py-3 rounded-2xl border border-[#E2E8F0] text-xs font-body text-[#0F172A] bg-white focus:ring-4 focus:ring-[#0D9488]/15 focus:border-[#0D9488] focus:outline-none transition-all cursor-pointer"
                  >
                    {state && getDistrictsForState(state).map((dist) => (
                      <option key={dist} value={dist}>{dist}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 rounded-full bg-[#0D9488] text-white font-button font-extrabold text-xs shadow-md hover:bg-[#0F766E] active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer mt-4"
              >
                {isLoading ? "Saving Profile..." : "Register Citizen Account"}
                <ArrowRight className="w-4 h-4 text-white" />
              </button>
            </form>

            <div className="pt-2 text-center text-xs font-body text-[#64748B]">
              Already have an authenticated profile?{" "}
              <Link to="/auth/login" className="font-button font-bold text-[#0D9488] hover:underline">
                Sign In
              </Link>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
