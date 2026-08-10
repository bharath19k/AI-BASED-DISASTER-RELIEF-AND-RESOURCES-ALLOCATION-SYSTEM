import React, { useState } from "react";
import { apiAI } from "../services/api";
import { Cpu, Sparkles, AlertCircle, ArrowRight, BarChart3, Loader2, Zap } from "lucide-react";
import { ALL_STATES, getDistrictsForState } from "../data/indiaLocations";

export const AIPredictionPage = () => {
  const [type, setType] = useState("LANDSLIDE");
  const [state, setState] = useState("Kerala");
  const [district, setDistrict] = useState("Wayanad");
  const [precipitationMmHr, setPrecipitationMmHr] = useState(120);
  const [slopeDegrees, setSlopeDegrees] = useState(35);
  const [populationDensity, setPopulationDensity] = useState(850);

  const [prediction, setPrediction] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleStateChange = (selectedState) => {
    setState(selectedState);
    const availableDistricts = getDistrictsForState(selectedState);
    if (availableDistricts.length > 0) {
      setDistrict(availableDistricts[0]);
    } else {
      setDistrict("");
    }
  };

  const applyPreset = (presetType, pState, pDist, prec, slope, pop) => {
    setType(presetType);
    setState(pState);
    setDistrict(pDist);
    setPrecipitationMmHr(prec);
    setSlopeDegrees(slope);
    setPopulationDensity(pop);
  };

  const handleRunAiPrediction = async (e) => {
    if (e) e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const res = await apiAI.predictSeverity({
        disasterType: type,
        location: `${district}, ${state}`,
        currentPrecipitation: precipitationMmHr,
        affectedPopulation: populationDensity * 10
      });
      setPrediction(res);
    } catch (err) {
      setError(err.message || "Prediction Engine service unavailable.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-mixture-canvas py-8 px-4 sm:px-6 lg:px-8 font-body text-[#0F172A]">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Disaster Photography Background Overlay Hero Banner Card */}
        <div className="bg-disaster-overlay-dark text-white rounded-3xl p-8 sm:p-10 border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
          <div className="space-y-3 max-w-xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-button font-extrabold text-white">
              <Cpu className="w-4 h-4 text-[#0D9488]" />
              <span>NATIONAL PREDICTION & RISK ENGINE</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-display font-black text-white tracking-tight leading-tight">
              Disaster Severity & Demand Forecast
            </h1>
            <p className="text-sm sm:text-base text-slate-200 font-body leading-relaxed max-w-xl">
              System intelligence modeling catastrophe trajectory, supply chain bottlenecks, and exact medical ration needs.
            </p>
          </div>

          <div className="px-4 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-tech font-extrabold text-emerald-300 flex items-center gap-2 relative z-10">
            <Cpu className="w-4 h-4 text-[#0D9488]" />
            <span>Engine: Risk Assessment v2.5</span>
          </div>
        </div>

        {/* 1-Click Quick Scenario Presets */}
        <div className="editorial-card p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border border-[#E2E8F0] shadow-2xs">
          <div className="flex items-center gap-2 text-xs font-button font-extrabold text-[#0F172A]">
            <Zap className="w-4 h-4 text-[#0D9488]" />
            <span>1-Click Test Scenarios:</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => applyPreset("LANDSLIDE", "Kerala", "Wayanad", 180, 42, 1200)}
              className="px-3.5 py-1.5 rounded-full bg-[#F4F8F6] border border-[#E2E8F0] text-xs font-button font-extrabold text-[#0F172A] hover:bg-[#0D9488] hover:text-white transition-all cursor-pointer"
            >
              ⚡ Wayanad Landslide
            </button>
            <button
              onClick={() => applyPreset("FLOOD", "Assam", "Guwahati", 210, 12, 1800)}
              className="px-3.5 py-1.5 rounded-full bg-[#F4F8F6] border border-[#E2E8F0] text-xs font-button font-extrabold text-[#0F172A] hover:bg-[#0D9488] hover:text-white transition-all cursor-pointer"
            >
              ⚡ Assam Flash Flood
            </button>
            <button
              onClick={() => applyPreset("CYCLONE", "Odisha", "Puri", 195, 8, 2200)}
              className="px-3.5 py-1.5 rounded-full bg-[#F4F8F6] border border-[#E2E8F0] text-xs font-button font-extrabold text-[#0F172A] hover:bg-[#0D9488] hover:text-white transition-all cursor-pointer"
            >
              ⚡ Odisha Cyclone
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Input Form */}
          <div className="lg:col-span-5 editorial-card p-6 sm:p-8 space-y-6 border border-[#E2E8F0]">
            <h2 className="text-lg font-heading font-extrabold text-[#0F172A] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#0D9488]" />
              Environmental Parameter Input
            </h2>

            {error && (
              <div className="p-4 rounded-2xl bg-red-500/10 border border-[#DC2626]/20 text-[#DC2626] text-xs font-button font-extrabold flex items-center gap-2.5">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleRunAiPrediction} className="space-y-5">
              
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-button font-extrabold text-[#0F172A] uppercase mb-1">Hazard Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-2xl border border-[#E2E8F0] text-xs sm:text-sm font-body text-[#0F172A] bg-white focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none cursor-pointer"
                  >
                    <option value="LANDSLIDE">LANDSLIDE</option>
                    <option value="FLOOD">FLASH FLOOD</option>
                    <option value="CYCLONE">CYCLONE / SURGE</option>
                    <option value="EARTHQUAKE">EARTHQUAKE</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-button font-extrabold text-[#0F172A] uppercase mb-1">State Sector *</label>
                    <select
                      value={state}
                      onChange={(e) => handleStateChange(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-2xl border border-[#E2E8F0] text-xs sm:text-sm font-body text-[#0F172A] bg-white focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none cursor-pointer"
                    >
                      {ALL_STATES.map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-button font-extrabold text-[#0F172A] uppercase mb-1">District *</label>
                    <select
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-2xl border border-[#E2E8F0] text-xs sm:text-sm font-body text-[#0F172A] bg-white focus:ring-2 focus:ring-[#0D9488]/20 focus:border-[#0D9488] focus:outline-none cursor-pointer"
                    >
                      {state && getDistrictsForState(state).map((dist) => (
                        <option key={dist} value={dist}>{dist}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-button font-extrabold text-[#0F172A] mb-1">
                  <span>Precipitation Rainfall:</span>
                  <span className="text-[#0D9488] font-number">{precipitationMmHr} mm/hr</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={250}
                  value={precipitationMmHr}
                  onChange={(e) => setPrecipitationMmHr(Number(e.target.value))}
                  className="w-full accent-[#0D9488] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-button font-extrabold text-[#0F172A] mb-1">
                  <span>Terrain Slope Gradient:</span>
                  <span className="text-[#D97706] font-number">{slopeDegrees}° angle</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={60}
                  value={slopeDegrees}
                  onChange={(e) => setSlopeDegrees(Number(e.target.value))}
                  className="w-full accent-[#D97706] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-button font-extrabold text-[#0F172A] mb-1">
                  <span>Population Density:</span>
                  <span className="text-[#059669] font-number">{populationDensity} / km²</span>
                </div>
                <input
                  type="range"
                  min={100}
                  max={3000}
                  step={50}
                  value={populationDensity}
                  onChange={(e) => setPopulationDensity(Number(e.target.value))}
                  className="w-full accent-[#059669] cursor-pointer"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 rounded-full bg-[#0D9488] text-white font-button font-extrabold text-xs hover:bg-[#0F766E] active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 text-white animate-spin" />
                    <span>Calculating Risk Assessment...</span>
                  </>
                ) : (
                  <>
                    <span>Execute Risk Assessment</span>
                    <ArrowRight className="w-4 h-4 text-white" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Output Results Box */}
          <div className="lg:col-span-7 space-y-6">
            {!prediction ? (
              <div className="editorial-card p-10 text-center space-y-4 flex flex-col items-center justify-center min-h-[380px] border border-[#E2E8F0]">
                <div className="w-16 h-16 rounded-full bg-[#E6F4F1] border border-[#B2E2D8] flex items-center justify-center">
                  <Cpu className="w-8 h-8 text-[#0D9488]" />
                </div>
                <h3 className="text-xl font-heading font-extrabold text-[#0F172A]">Awaiting Risk Assessment</h3>
                <p className="text-sm text-[#64748B] max-w-md font-body leading-relaxed font-medium">
                  Adjust rainfall, terrain slope, and population parameters on the left or click one of the <strong>1-Click Test Scenarios</strong> above to generate real-time severity scores and resource recommendations.
                </p>
              </div>
            ) : (
              <div className="editorial-card p-6 sm:p-8 space-y-6 border border-[#E2E8F0] animate-in fade-in">
                
                <div className="p-6 rounded-3xl bg-[#0F172A] text-white flex flex-col sm:flex-row items-center justify-between gap-6 border border-slate-800 shadow-xl">
                  <div>
                    <span className="text-[10px] uppercase font-tech text-slate-400 font-bold">Risk Assessment Score</span>
                    <h3 className="text-3xl font-number font-black text-white mt-1">{prediction.severityScore} <span className="text-base font-normal text-slate-400">/ 100</span></h3>
                    <p className="text-xs text-[#F59E0B] mt-1 font-button font-extrabold">Category: {prediction.severityCategory}</p>
                  </div>

                  <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-4 text-center">
                    <span className="text-[10px] text-slate-400 font-tech uppercase font-bold block">Recommended Action</span>
                    <span className="text-xs font-button font-extrabold text-[#34D399]">{prediction.recommendedAction}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-button font-extrabold text-[#0F172A] uppercase tracking-wider flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-[#0D9488]" />
                    Calculated Resource Allocation Requirements
                  </h4>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <div className="p-4 bg-[#F8FAF9] border border-[#E2E8F0] rounded-2xl text-center hover-lift">
                      <span className="text-[10px] text-[#64748B] font-button uppercase font-extrabold block">Food Kits</span>
                      <span className="text-lg font-number font-black text-[#0F172A]">{Number(prediction.resourceAllocation?.foodRationKits || 0).toLocaleString()}</span>
                    </div>

                    <div className="p-4 bg-[#F8FAF9] border border-[#E2E8F0] rounded-2xl text-center hover-lift">
                      <span className="text-[10px] text-[#64748B] font-button uppercase font-extrabold block">Drinking Water</span>
                      <span className="text-lg font-number font-black text-[#0F172A]">{Number(prediction.resourceAllocation?.waterLiters || 0).toLocaleString()} L</span>
                    </div>

                    <div className="p-4 bg-[#F8FAF9] border border-[#E2E8F0] rounded-2xl text-center hover-lift">
                      <span className="text-[10px] text-[#64748B] font-button uppercase font-extrabold block">Trauma Kits</span>
                      <span className="text-lg font-number font-black text-[#0F172A]">{prediction.resourceAllocation?.medicalTraumaKits}</span>
                    </div>

                    <div className="p-4 bg-[#F8FAF9] border border-[#E2E8F0] rounded-2xl text-center hover-lift">
                      <span className="text-[10px] text-[#64748B] font-button uppercase font-extrabold block">Evacuation Boats</span>
                      <span className="text-lg font-number font-black text-[#0F172A]">{prediction.resourceAllocation?.evacuationBoats}</span>
                    </div>

                    <div className="p-4 bg-[#F8FAF9] border border-[#E2E8F0] rounded-2xl text-center col-span-2 sm:col-span-2 hover-lift">
                      <span className="text-[10px] text-[#64748B] font-button uppercase font-extrabold block">NDRF Cadre Needed</span>
                      <span className="text-lg font-number font-black text-[#059669]">{prediction.resourceAllocation?.rescuePersonnel} Officers</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-[#F8FAF9] border border-[#E2E8F0] rounded-2xl space-y-2">
                  <h4 className="text-xs font-button font-extrabold text-[#0F172A] uppercase tracking-wider flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#0D9488]" />
                    Intelligent Risk Analysis
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed font-body">
                    {prediction.explanation}
                  </p>
                </div>

              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
