import React from "react";

export const ReliefOpsLogo = ({ size = "md", showText = true, theme = "light" }) => {
  const markSizeClasses = {
    sm: "w-7 h-7",
    md: "w-9 h-9",
    lg: "w-12 h-12",
    xl: "w-16 h-16"
  };

  const textColor = theme === "dark" ? "text-white" : "text-[#111827]";

  return (
    <div className="flex items-center gap-2 shrink-0 select-none">
      <img 
        src="/logo.png" 
        alt="RELIEFOPS Logo" 
        className={`${markSizeClasses[size]} object-contain rounded-xl shadow-xs`} 
      />
      {showText && (
        <span className={`font-['Karla'] font-black text-xl sm:text-2xl tracking-tight leading-none ${textColor}`}>
          RELIEF<span className="text-[#2563EB]">OPS</span>
        </span>
      )}
    </div>
  );
};
