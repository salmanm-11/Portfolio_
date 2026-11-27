import { useState } from "react";
import { TrendingUp, Users, MapPin, Activity, Clock, BarChart2, ShieldAlert } from "lucide-react";

interface SalesData {
  revenue: string;
  targetAchieved: number;
  segments: { name: string; pct: number; color: string }[];
  regionalShare: { name: string; sales: number }[];
  trend: number[];
}

const SALES_REPORT: Record<string, SalesData> = {
  "All Regions": {
    revenue: "$2,450,000",
    targetAchieved: 96,
    segments: [
      { name: "Enterprise", pct: 45, color: "#00E5FF" },
      { name: "Mid-Market", pct: 35, color: "#8B5CF6" },
      { name: "SMB", pct: 20, color: "#3B82F6" }
    ],
    regionalShare: [
      { name: "North", sales: 620 },
      { name: "South", sales: 780 },
      { name: "East", sales: 490 },
      { name: "West", sales: 560 }
    ],
    trend: [40, 65, 50, 85, 75, 95]
  },
  North: {
    revenue: "$620,000",
    targetAchieved: 92,
    segments: [
      { name: "Enterprise", pct: 40, color: "#00E5FF" },
      { name: "Mid-Market", pct: 30, color: "#8B5CF6" },
      { name: "SMB", pct: 30, color: "#3B82F6" }
    ],
    regionalShare: [
      { name: "North", sales: 620 },
      { name: "South", sales: 0 },
      { name: "East", sales: 0 },
      { name: "West", sales: 0 }
    ],
    trend: [30, 45, 35, 55, 60, 70]
  },
  South: {
    revenue: "$780,000",
    targetAchieved: 98,
    segments: [
      { name: "Enterprise", pct: 50, color: "#00E5FF" },
      { name: "Mid-Market", pct: 35, color: "#8B5CF6" },
      { name: "SMB", pct: 15, color: "#3B82F6" }
    ],
    regionalShare: [
      { name: "North", sales: 0 },
      { name: "South", sales: 780 },
      { name: "East", sales: 0 },
      { name: "West", sales: 0 }
    ],
    trend: [50, 60, 55, 75, 80, 95]
  },
  East: {
    revenue: "$490,000",
    targetAchieved: 94,
    segments: [
      { name: "Enterprise", pct: 35, color: "#00E5FF" },
      { name: "Mid-Market", pct: 45, color: "#8B5CF6" },
      { name: "SMB", pct: 20, color: "#3B82F6" }
    ],
    regionalShare: [
      { name: "North", sales: 0 },
      { name: "South", sales: 0 },
      { name: "East", sales: 490 },
      { name: "West", sales: 0 }
    ],
    trend: [25, 35, 30, 60, 55, 65]
  },
  West: {
    revenue: "$560,000",
    targetAchieved: 95,
    segments: [
      { name: "Enterprise", pct: 42, color: "#00E5FF" },
      { name: "Mid-Market", pct: 38, color: "#8B5CF6" },
      { name: "SMB", pct: 20, color: "#3B82F6" }
    ],
    regionalShare: [
      { name: "North", sales: 0 },
      { name: "South", sales: 0 },
      { name: "East", sales: 0 },
      { name: "West", sales: 560 }
    ],
    trend: [35, 50, 40, 70, 65, 80]
  }
};

interface HospitalData {
  patientCount: string;
  avgWaitTime: string;
  admissions: { name: string; pct: number; color: string }[];
  occupancyByWard: { name: string; level: number }[];
  trend: number[];
}

const HOSPITAL_REPORT: Record<string, HospitalData> = {
  "All Wards": {
    patientCount: "12,450",
    avgWaitTime: "22 min",
    admissions: [
      { name: "Emergency", pct: 40, color: "#f43f5e" },
      { name: "Inpatient", pct: 45, color: "#8B5CF6" },
      { name: "Outpatient", pct: 15, color: "#00E5FF" }
    ],
    occupancyByWard: [
      { name: "ER", level: 85 },
      { name: "ICU", level: 92 },
      { name: "General", level: 75 },
      { name: "Pediatrics", level: 60 }
    ],
    trend: [100, 120, 110, 140, 130, 160]
  },
  ER: {
    patientCount: "4,200",
    avgWaitTime: "35 min",
    admissions: [
      { name: "Emergency", pct: 85, color: "#f43f5e" },
      { name: "Inpatient", pct: 10, color: "#8B5CF6" },
      { name: "Outpatient", pct: 5, color: "#00E5FF" }
    ],
    occupancyByWard: [
      { name: "ER", level: 85 },
      { name: "ICU", level: 0 },
      { name: "General", level: 0 },
      { name: "Pediatrics", level: 0 }
    ],
    trend: [50, 60, 55, 75, 70, 85]
  },
  ICU: {
    patientCount: "850",
    avgWaitTime: "8 min",
    admissions: [
      { name: "Emergency", pct: 60, color: "#f43f5e" },
      { name: "Inpatient", pct: 38, color: "#8B5CF6" },
      { name: "Outpatient", pct: 2, color: "#00E5FF" }
    ],
    occupancyByWard: [
      { name: "ER", level: 0 },
      { name: "ICU", level: 92 },
      { name: "General", level: 0 },
      { name: "Pediatrics", level: 0 }
    ],
    trend: [15, 20, 18, 25, 22, 30]
  }
};

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<"sales" | "hospital">("sales");
  const [selectedRegion, setSelectedRegion] = useState<string>("All Regions");
  const [selectedWard, setSelectedWard] = useState<string>("All Wards");

  const salesData = SALES_REPORT[selectedRegion] || SALES_REPORT["All Regions"];
  const hospitalData = HOSPITAL_REPORT[selectedWard] || HOSPITAL_REPORT["All Wards"];

  return (
    <section
      id="dashboard"
      className="relative py-24 px-6 md:px-12 lg:px-20 border-t border-white/5 bg-[#040718] z-10"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Title Heading */}
        <div className="text-center md:text-left">
          <p className="text-xs font-jetbrains text-[#00E5FF] uppercase tracking-widest font-semibold mb-2">
            05 / Interactive Analytics Simulation
          </p>
          <h2 className="text-3xl md:text-4xl font-space font-bold text-white">
            Live Executive BI Telemetry
          </h2>
          <div className="w-12 h-[2px] bg-[#00E5FF] mt-4 mx-auto md:mx-0" />
        </div>

        {/* Dashboard Shell Frame */}
        <div className="rounded-3xl glass-panel border border-white/10 p-6 md:p-8 bg-gradient-to-b from-[#080d24] to-[#040716] shadow-2xl relative overflow-hidden">
          {/* Dashboard Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF]">
                <BarChart2 size={18} />
              </div>
              <div>
                <h3 className="font-space font-bold text-white text-base md:text-lg">
                  {activeTab === "sales" ? "Enterprise Sales Intelligence" : "Hospital Operations & Flow"}
                </h3>
                <span className="text-[10px] font-jetbrains text-[#00E5FF] tracking-wider uppercase font-medium">
                  Real-Time Drill-Through Simulation
                </span>
              </div>
            </div>

            {/* Model Toggle Switcher */}
            <div className="flex items-center p-1 rounded-2xl bg-white/5 border border-white/10">
              <button
                onClick={() => setActiveTab("sales")}
                className={`px-4 py-2 rounded-xl text-xs font-space font-semibold transition-all duration-200 cursor-pointer ${
                  activeTab === "sales"
                    ? "bg-[#00E5FF] text-[#030510] shadow-md shadow-[#00E5FF]/20"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                💼 Sales Model
              </button>
              <button
                onClick={() => setActiveTab("hospital")}
                className={`px-4 py-2 rounded-xl text-xs font-space font-semibold transition-all duration-200 cursor-pointer ${
                  activeTab === "hospital"
                    ? "bg-[#8B5CF6] text-white shadow-md shadow-[#8B5CF6]/20"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                🏥 Healthcare Model
              </button>
            </div>
          </div>

          {/* Body Content */}
          {activeTab === "sales" ? (
            /* SALES VIEW */
            <div className="pt-6 space-y-6">
              {/* Region Filter Controls */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-jetbrains text-slate-400 mr-2 flex items-center gap-1">
                  <MapPin size={13} className="text-[#00E5FF]" /> Region:
                </span>
                {["All Regions", "North", "South", "East", "West"].map((region) => (
                  <button
                    key={region}
                    onClick={() => setSelectedRegion(region)}
                    className={`px-3 py-1 rounded-lg text-xs font-inter transition-all duration-150 cursor-pointer border ${
                      selectedRegion === region
                        ? "bg-[#00E5FF]/20 border-[#00E5FF] text-white font-semibold"
                        : "bg-white/5 border-white/5 text-slate-400 hover:border-white/15 hover:text-white"
                    }`}
                  >
                    {region}
                  </button>
                ))}
              </div>

              {/* KPI Cards Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5">
                  <span className="text-xs text-slate-400 font-inter">Total Revenue Pipeline</span>
                  <div className="text-2xl md:text-3xl font-jetbrains font-bold text-white mt-1">
                    {salesData.revenue}
                  </div>
                  <span className="text-[10px] text-emerald-400 font-jetbrains flex items-center gap-1 mt-1">
                    <TrendingUp size={11} /> +12.4% MoM Growth
                  </span>
                </div>

                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5">
                  <span className="text-xs text-slate-400 font-inter">Quota Attainment</span>
                  <div className="text-2xl md:text-3xl font-jetbrains font-bold text-[#00E5FF] mt-1">
                    {salesData.targetAchieved}%
                  </div>
                  <div className="w-full bg-white/10 h-1.5 rounded-full mt-2.5 overflow-hidden">
                    <div
                      className="bg-[#00E5FF] h-full rounded-full transition-all duration-500"
                      style={{ width: `${salesData.targetAchieved}%` }}
                    />
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5">
                  <span className="text-xs text-slate-400 font-inter">Customer Segment Share</span>
                  <div className="flex items-center gap-2 mt-2">
                    {salesData.segments.map((seg) => (
                      <div key={seg.name} className="flex-1">
                        <div className="flex justify-between text-[10px] font-jetbrains text-slate-400 mb-1">
                          <span>{seg.name}</span>
                          <span>{seg.pct}%</span>
                        </div>
                        <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${seg.pct}%`, backgroundColor: seg.color }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Regional Share Bar Grid */}
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                <h4 className="font-space font-semibold text-xs text-slate-400 uppercase tracking-wider">
                  Regional Performance Comparison ($ Thousands)
                </h4>
                <div className="space-y-2">
                  {salesData.regionalShare.map((r) => (
                    <div key={r.name} className="space-y-1">
                      <div className="flex justify-between text-xs font-inter text-slate-300">
                        <span>{r.name} Zone</span>
                        <span className="font-jetbrains text-[#00E5FF]">${r.sales}k</span>
                      </div>
                      <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-[#00E5FF] to-[#8B5CF6] h-full rounded-full transition-all duration-500"
                          style={{ width: `${Math.min((r.sales / 800) * 100, 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* HOSPITAL VIEW */
            <div className="pt-6 space-y-6">
              {/* Ward Filter Controls */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-jetbrains text-slate-400 mr-2 flex items-center gap-1">
                  <Activity size={13} className="text-[#8B5CF6]" /> Ward:
                </span>
                {["All Wards", "ER", "ICU"].map((ward) => (
                  <button
                    key={ward}
                    onClick={() => setSelectedWard(ward)}
                    className={`px-3 py-1 rounded-lg text-xs font-inter transition-all duration-150 cursor-pointer border ${
                      selectedWard === ward
                        ? "bg-[#8B5CF6]/20 border-[#8B5CF6] text-white font-semibold"
                        : "bg-white/5 border-white/5 text-slate-400 hover:border-white/15 hover:text-white"
                    }`}
                  >
                    {ward}
                  </button>
                ))}
              </div>

              {/* Hospital KPI Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5">
                  <span className="text-xs text-slate-400 font-inter">Patients Treated</span>
                  <div className="text-2xl md:text-3xl font-jetbrains font-bold text-white mt-1">
                    {hospitalData.patientCount}
                  </div>
                  <span className="text-[10px] text-slate-400 font-jetbrains flex items-center gap-1 mt-1">
                    <Users size={11} className="text-[#00E5FF]" /> 99.5% Record Accuracy
                  </span>
                </div>

                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5">
                  <span className="text-xs text-slate-400 font-inter">Avg Emergency Wait Time</span>
                  <div className="text-2xl md:text-3xl font-jetbrains font-bold text-rose-400 mt-1">
                    {hospitalData.avgWaitTime}
                  </div>
                  <span className="text-[10px] text-emerald-400 font-jetbrains flex items-center gap-1 mt-1">
                    <Clock size={11} /> -18% vs Baseline
                  </span>
                </div>

                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5">
                  <span className="text-xs text-slate-400 font-inter">Admission Category Ratio</span>
                  <div className="flex items-center gap-2 mt-2">
                    {hospitalData.admissions.map((adm) => (
                      <div key={adm.name} className="flex-1">
                        <div className="flex justify-between text-[10px] font-jetbrains text-slate-400 mb-1">
                          <span>{adm.name}</span>
                          <span>{adm.pct}%</span>
                        </div>
                        <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${adm.pct}%`, backgroundColor: adm.color }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Ward Occupancy */}
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                <h4 className="font-space font-semibold text-xs text-slate-400 uppercase tracking-wider">
                  Bed Occupancy Rates by Ward
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {hospitalData.occupancyByWard.map((w) => (
                    <div key={w.name} className="p-3 rounded-xl bg-white/5 border border-white/5 text-center">
                      <span className="text-xs text-slate-400 font-inter block">{w.name} Ward</span>
                      <span className={`text-xl font-jetbrains font-bold mt-1 block ${
                        w.level > 90 ? "text-rose-400" : w.level > 70 ? "text-amber-400" : "text-emerald-400"
                      }`}>
                        {w.level}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
