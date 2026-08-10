import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "../context/AuthContext";
import { useLive } from "../context/LiveContext";
import { ReliefOpsLogo } from "./ReliefOpsLogo";
import { 
  ShieldAlert, 
  MapPin, 
  Package, 
  Home, 
  Cpu, 
  FileText, 
  Bell, 
  LifeBuoy, 
  Activity, 
  ChevronDown, 
  Menu, 
  X, 
  LogOut,
  LogIn,
  Building2,
  Users
} from "lucide-react";
import { PERMISSIONS } from "../config/permissions";

export const Navbar = () => {
  const { user, logout, hasPermission } = useAuth();
  const { notifications = [], isLiveConnected } = useLive();
  const navigate = useNavigate();
  const location = useLocation();

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
    setIsMobileMenuOpen(false);
    navigate("/auth/login");
  };

  const unreadNotifs = (notifications || []).filter((n) => !n.read).length;

  const roleColors = {
    CITIZEN: "bg-[#0D9488]/10 text-[#0D9488] border-[#0D9488]/30",
    NGO: "bg-purple-500/10 text-purple-600 border-purple-500/30",
    FIELD_OFFICER: "bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/30",
    VOLUNTEER: "bg-blue-500/10 text-blue-600 border-blue-500/30",
    ADMIN: "bg-[#DC2626]/10 text-[#DC2626] border-[#DC2626]/30"
  };

  const roleLabels = {
    CITIZEN: "Citizen Portal",
    NGO: "NGO Partner",
    FIELD_OFFICER: "Field Command",
    VOLUNTEER: "Volunteer Cadre",
    ADMIN: "NEOC Master Admin"
  };

  // Raw nav items
  const rawPrimaryNavItems = [
    { label: "Overview", path: "/landing", icon: Home, requiredPermission: null },
    { label: "Dashboard", path: "/dashboard", icon: Activity, requiredPermission: null },
    { label: "Disaster Map", path: "/map", icon: MapPin, requiredPermission: PERMISSIONS.DISASTERS_VIEW },
    { label: "SOS Requests", path: "/requests", icon: LifeBuoy, requiredPermission: null }
  ];

  const rawSecondaryNavItems = [
    { label: "Resources", path: "/resources", icon: Package, requiredPermission: PERMISSIONS.RESOURCES_VIEW },
    { label: "Volunteers", path: "/volunteers", icon: Users, requiredPermission: PERMISSIONS.VOLUNTEERS_VIEW },
    { label: "Shelters", path: "/shelters", icon: Building2, requiredPermission: PERMISSIONS.SHELTERS_VIEW },
    { label: "Risk Forecast", path: "/ai-prediction", icon: Cpu, requiredPermission: PERMISSIONS.AI_PREDICT },
    { label: "Analytics & Reports", path: "/reports", icon: FileText, requiredPermission: PERMISSIONS.REPORTS_VIEW }
  ];

  // Filter based on user permissions
  const primaryNavItems = rawPrimaryNavItems.filter(
    (item) => !item.requiredPermission || hasPermission(item.requiredPermission)
  );

  const secondaryNavItems = rawSecondaryNavItems.filter(
    (item) => !item.requiredPermission || hasPermission(item.requiredPermission)
  );

  const allNavItems = [...primaryNavItems, ...secondaryNavItems];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] text-[#0F172A] shadow-xs box-border">
      <div className="w-full px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 gap-4 box-border">
        
        {/* LEFT SECTION: Logo & Tagline (Positioned close to the left edge) */}
        <div className="flex items-center gap-3 shrink-0">
          <Link to="/landing" className="group flex items-center gap-2.5 hover:opacity-90 transition-opacity">
            <ReliefOpsLogo size="md" showText={true} theme="light" />
            <span className="hidden md:inline-block text-[11px] font-['Karla'] font-bold text-[#64748B] border-l border-[#E2E8F0] pl-2.5">
              Disaster Relief & Resource Network
            </span>
          </Link>

          {/* Live Telemetry Pill */}
          <div className="hidden 2xl:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E6F4F1] border border-[#B2E2D8] text-[10px] font-['Karla'] font-extrabold text-[#0D9488] tracking-wide">
            <span className={`w-2 h-2 rounded-full ${isLiveConnected ? "bg-[#10B981] animate-pulse" : "bg-[#F59E0B]"}`} />
            <span>{isLiveConnected ? "TELEMETRY LIVE" : "FEEDS POLLING"}</span>
          </div>
        </div>

        {/* CENTER SECTION: Compact Navigation Group (Centered in Navbar) */}
        <div className="hidden lg:flex items-center justify-center flex-1 min-w-0">
          <nav className="flex items-center gap-1 bg-[#F4F8F6] p-1 rounded-full border border-[#E2E8F0]">
            {primaryNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-['Karla'] font-extrabold transition-all duration-200 ease-out whitespace-nowrap ${
                    isActive
                      ? "bg-[#0D9488] text-white shadow-2xs"
                      : "text-[#475569] hover:text-[#0F172A] hover:bg-white/60"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? "text-white" : "text-[#0D9488]"}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}

            {/* Operations Dropdown Button */}
            {secondaryNavItems.length > 0 && (
              <div className="relative">
                <button
                  onClick={() => setIsMoreMenuOpen(!isMoreMenuOpen)}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border border-[#E2E8F0] text-[#0F172A] font-['Karla'] font-extrabold text-xs hover:border-[#0D9488] transition-all duration-200 cursor-pointer whitespace-nowrap shadow-2xs"
                >
                  <span className="text-[#0D9488]">OPERATIONS</span>
                  <ChevronDown className={`w-3 h-3 text-[#0D9488] transition-transform duration-200 ${isMoreMenuOpen ? "rotate-180" : ""}`} />
                </button>

                <AnimatePresence>
                  {isMoreMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.96 }}
                      transition={{ duration: 0.18, ease: "easeOut" }}
                      className="absolute left-0 top-full mt-2 w-52 bg-white rounded-2xl shadow-xl border border-[#E2E8F0] py-2 z-[100] divide-y divide-[#F1F5F9] text-[#0F172A]"
                    >
                      {secondaryNavItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;
                        return (
                          <Link
                            key={item.path}
                            to={item.path}
                            onClick={() => setIsMoreMenuOpen(false)}
                            className={`flex items-center gap-2.5 px-3.5 py-2 text-xs font-['Karla'] font-bold transition-colors duration-150 ${
                              isActive ? "bg-[#E6F4F1] text-[#0D9488] font-extrabold" : "text-[#475569] hover:bg-[#F8FAF9] hover:text-[#0F172A]"
                            }`}
                          >
                            <Icon className="w-4 h-4 text-[#0D9488]" />
                            <span>{item.label}</span>
                          </Link>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </nav>
        </div>

        {/* RIGHT SECTION: Action Controls & Profile (Positioned close to the right edge) */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          
          {/* Teal SOS Request Pill Button */}
          <button
            onClick={() => navigate("/requests?action=new")}
            className="flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#0D9488] text-white font-['Karla'] font-extrabold text-xs shadow-2xs hover:bg-[#0F766E] active:scale-98 transition-all duration-200 cursor-pointer whitespace-nowrap"
          >
            <ShieldAlert className="w-4 h-4 text-white shrink-0" />
            <span className="hidden sm:inline">+ SOS Request</span>
            <span className="sm:hidden">SOS</span>
          </button>

          {/* Notification Bell */}
          <div className="relative">
            <button
              onClick={() => setIsNotifOpen(!isNotifOpen)}
              className="relative p-1.5 sm:p-2 rounded-full text-[#475569] hover:text-[#0F172A] hover:bg-[#F4F8F6] transition-colors duration-200 cursor-pointer border border-transparent hover:border-[#E2E8F0]"
            >
              <Bell className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-[#475569]" />
              {unreadNotifs > 0 && (
                <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-[#DC2626] text-white text-[9px] font-black flex items-center justify-center animate-pulse">
                  {unreadNotifs}
                </span>
              )}
            </button>

            <AnimatePresence>
              {isNotifOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.96 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="absolute right-0 top-full mt-2 w-80 sm:w-96 max-w-[calc(100vw-1.5rem)] bg-white rounded-3xl shadow-2xl border border-[#E2E8F0] py-3 z-[100] text-[#0F172A]"
                >
                  <div className="px-4 py-2 border-b border-[#E2E8F0] flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-[#0D9488]" />
                      <h4 className="text-xs font-['Karla'] font-bold text-[#0F172A]">Emergency Broadcasts</h4>
                    </div>
                    <span className="text-[10px] font-['Karla'] text-[#64748B]">{notifications.length} alerts</span>
                  </div>

                  <div className="max-h-72 overflow-y-auto divide-y divide-[#E2E8F0]">
                    {notifications.length === 0 ? (
                      <p className="p-4 text-xs text-[#64748B] text-center font-['Karla']">No active alerts right now.</p>
                    ) : (
                      notifications.map((n) => (
                        <div key={n.id} className="p-3 hover:bg-[#F8FAF9] transition-colors duration-150">
                          <div className="flex items-start justify-between gap-2">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase font-['Karla'] ${
                                n.type === "ALERT"
                                  ? "bg-[#DC2626]/10 text-[#DC2626]"
                                  : n.type === "WARNING"
                                  ? "bg-[#F59E0B]/10 text-[#F59E0B]"
                                  : "bg-[#0D9488]/10 text-[#0D9488]"
                              }`}
                            >
                              {n.type}
                            </span>
                            <span className="text-[10px] text-[#64748B] font-['Karla']">
                              {new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          <p className="text-xs font-['Karla'] font-bold text-[#0F172A] mt-1">{n.title}</p>
                          <p className="text-xs text-[#64748B] mt-0.5 font-['Karla'] leading-snug">{n.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Profile Card */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-[#E6F4F1] border border-[#B2E2D8] text-xs font-['Karla'] text-[#0F172A] hover:bg-[#D9EFEA] transition-all duration-200 cursor-pointer shadow-2xs"
              >
                <div className="w-7 h-7 rounded-full bg-[#0D9488] text-white flex items-center justify-center font-black text-xs shadow-xs shrink-0">
                  {user.name ? user.name.charAt(0).toUpperCase() : (user.email ? user.email.charAt(0).toUpperCase() : "U")}
                </div>
                <div className="hidden sm:flex flex-col text-left max-w-[110px] xl:max-w-[130px]">
                  <span className="text-xs font-['Karla'] font-black text-[#0F172A] leading-tight truncate">{user.name || user.email}</span>
                  <span className="text-[10px] text-[#0D9488] font-['Karla'] font-extrabold leading-tight">{roleLabels[user.role] || user.role}</span>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-[#0D9488] shrink-0" />
              </button>

              <AnimatePresence>
                {isUserMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.96 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="absolute right-0 top-full mt-2 w-72 max-w-[calc(100vw-1.5rem)] bg-white rounded-3xl shadow-2xl border border-[#E2E8F0] py-3 z-[100] divide-y divide-[#E2E8F0] font-['Karla'] text-[#0F172A]"
                  >
                    <div className="px-4 py-2 space-y-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-[#0D9488] text-white flex items-center justify-center font-black text-base shadow-sm shrink-0">
                          {user.name ? user.name.charAt(0).toUpperCase() : (user.email ? user.email.charAt(0).toUpperCase() : "U")}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-extrabold text-[#0F172A] truncate">{user.name || user.email}</p>
                          <p className="text-[11px] text-[#64748B] truncate">{user.email}</p>
                        </div>
                      </div>

                      <div className="pt-1 flex flex-wrap items-center gap-1.5">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase border ${roleColors[user.role] || "bg-slate-100 text-[#64748B] border-[#E2E8F0]"}`}>
                          {roleLabels[user.role] || user.role}
                        </span>
                      </div>
                    </div>

                    <div className="p-1.5 space-y-0.5">
                      <button
                        onClick={() => {
                          setIsUserMenuOpen(false);
                          navigate("/dashboard");
                        }}
                        className="w-full text-left px-3 py-2.5 rounded-2xl text-xs font-bold text-[#0F172A] hover:bg-[#F4F8F6] flex items-center gap-2.5 cursor-pointer transition-colors duration-150"
                      >
                        <Activity className="w-4 h-4 text-[#0D9488]" />
                        <span>My Command Center</span>
                      </button>

                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-3 py-2.5 rounded-2xl text-xs font-bold text-[#DC2626] hover:bg-[#DC2626]/10 flex items-center gap-2.5 cursor-pointer transition-colors duration-150"
                      >
                        <LogOut className="w-4 h-4 text-[#DC2626]" />
                        <span>Sign Out System</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/auth/login"
                className="flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full border border-[#E2E8F0] text-[#0F172A] font-bold text-xs hover:bg-[#F4F8F6] transition-colors duration-200"
              >
                <LogIn className="w-3.5 h-3.5 text-[#0D9488]" />
                <span>Log In</span>
              </Link>
              <Link
                to="/auth/register"
                className="px-4 py-1.5 sm:px-5 sm:py-2 rounded-full bg-[#0D9488] text-white font-extrabold text-xs shadow-2xs hover:bg-[#0F766E] transition-all duration-200"
              >
                Register
              </Link>
            </div>
          )}

          {/* Mobile Navigation Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-1.5 sm:p-2 rounded-full text-[#475569] hover:text-[#0F172A] hover:bg-slate-100 transition-colors duration-200 cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="lg:hidden border-t border-[#E2E8F0] bg-white px-4 pt-3 pb-6 space-y-2 overflow-hidden shadow-xl"
          >
            {allNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-colors duration-150 ${
                    isActive ? "bg-[#0D9488] text-white" : "text-[#475569] hover:bg-[#F4F8F6]"
                  }`}
                >
                  <Icon className="w-5 h-5 text-[#0D9488]" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
