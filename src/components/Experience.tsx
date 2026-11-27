import { useState } from "react";
import { Calendar, Plus, Minus, BarChart, Database, Cpu, Sparkles, Zap, ShieldAlert } from "lucide-react";

interface Milestone {
  title: string;
  icon: any;
  metric?: string;
  problem: string;
  solution: string;
  outcome: string;
}

const MILESTONES: Milestone[] = [
  {
    title: "Executive Dashboard Development",
    icon: BarChart,
    metric: "8+ Corporate Reports Built",
    problem: "Operational sales and delivery data was scattered across 15+ disparate spreadsheets, resulting in manual copy-pasting for executive reviews.",
    solution: "Designed multi-page interactive Power BI reports mapped to department hierarchies, establishing a unified single source of truth.",
    outcome: "C-level leadership received instant visibility into operational parameters, completely eliminating manual compilation overhead."
  },
  {
    title: "SQL Query Optimization",
    icon: Database,
    metric: "40% Faster Query Runtimes",
    problem: "Analytics queries ran extremely slow because of heavy nested loops, causing delays in monthly financial closing workflows.",
    solution: "Refactored legacy calculations into modular Common Table Expressions (CTEs), introduced indexes, and standardized join keys.",
    outcome: "Reduced database query runtimes by 40%, delivering insight extracts in seconds rather than minutes."
  },
  {
    title: "Power Query ETL Automation",
    icon: Cpu,
    metric: "100% Ingestion Accuracy",
    problem: "Raw input reports arrived with inconsistent date formats, null fields, and naming conflicts, breaking previous automated visuals.",
    solution: "Created resilient ETL scripts in Power Query to automatically type-cast column values, fill gaps, and merge datasets.",
    outcome: "Eliminated reporting downtime caused by dirty source documents, ensuring a 100% resilient daily ingestion cycle."
  },
  {
    title: "Time-Intelligence & Custom DAX",
    icon: Sparkles,
    metric: "10+ Custom Measures",
    problem: "Static percentage differences failed to accurately capture complex month-over-month compound growth trends across varying product cycles.",
    solution: "Authored custom time-intelligence DAX measures utilizing CALCULATE, FILTER, and SAMEPERIODLASTYEAR to track rolling timelines.",
    outcome: "Delivered precise cohort analysis metrics showing clean growth trajectories for strategic planning."
  }
];

export default function Experience() {
  const [expandedIdx, setExpandedIdx] = useState<number | null>(0);

  const toggleExpand = (idx: number) => {
    setExpandedIdx(expandedIdx === idx ? null : idx);
  };

  return (
    <section
      id="experience"
      className="relative py-24 px-6 md:px-12 lg:px-20 border-t border-white/5 bg-[#040718] z-10"
    >
      <div className="max-w-6xl mx-auto">
        {/* Title Heading */}
        <div className="text-center md:text-left mb-16">
          <p className="text-xs font-jetbrains text-[#00E5FF] uppercase tracking-widest font-semibold mb-2">
            03 / Industry Experience
          </p>
          <h2 className="text-3xl md:text-4xl font-space font-bold text-white">
            Professional Experience
          </h2>
          <div className="w-12 h-[2px] bg-[#00E5FF] mt-4 mx-auto md:mx-0" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Company Brief - Left 4 Columns */}
          <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-28">
            <div className="glass-panel p-6 rounded-3xl border border-white/10 shadow-xl bg-gradient-to-tr from-[#080d22] to-[#0c1433]">
              <div className="flex items-center space-x-3.5 mb-4">
                <div className="w-11 h-11 rounded-2xl bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center relative overflow-hidden">
                  <img
                    src="/rubixe-favicon.png"
                    alt="Rubixe Logo"
                    className="w-7 h-7 object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-space font-bold text-lg text-white">
                    Rubixe
                  </h3>
                  <span className="text-xs text-slate-400 font-inter">
                    AI & Digital Transformation Solutions &bull; Bangalore
                  </span>
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-white/5">
                <div className="flex items-center space-x-2 text-xs font-semibold text-white">
                  <span className="px-2 py-0.5 rounded bg-[#00E5FF]/20 text-[#00E5FF] font-jetbrains text-[10px]">
                    Role
                  </span>
                  <span>Data Analyst Intern</span>
                </div>

                <div className="flex items-center space-x-2 text-xs font-semibold text-slate-400">
                  <Calendar size={14} />
                  <span className="font-jetbrains">6 Months &bull; Bangalore, India</span>
                </div>
              </div>
            </div>

            {/* Achievement Badges */}
            <div className="grid grid-cols-2 gap-3.5">
              <div className="glass-panel p-4 rounded-2xl border border-white/5 text-left">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center mb-2.5">
                  <Zap className="text-emerald-400" size={16} />
                </div>
                <span className="text-2xl font-jetbrains font-bold text-white leading-none">
                  40%
                </span>
                <span className="text-[10px] text-slate-400 font-inter mt-1.5 block leading-tight">
                  Faster Query Speeds
                </span>
              </div>

              <div className="glass-panel p-4 rounded-2xl border border-white/5 text-left">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center mb-2.5">
                  <ShieldAlert className="text-cyan-400" size={16} />
                </div>
                <span className="text-2xl font-jetbrains font-bold text-white leading-none">
                  100%
                </span>
                <span className="text-[10px] text-slate-400 font-inter mt-1.5 block leading-tight">
                  Data Accuracy Score
                </span>
              </div>
            </div>
          </div>

          {/* Milestone Accordions - Right 8 Columns */}
          <div className="lg:col-span-8 space-y-4">
            <h4 className="font-space font-semibold text-sm text-slate-400 mb-3 uppercase tracking-wider">
              Core Achievements & Case Studies
            </h4>

            {MILESTONES.map((item, idx) => {
              const MilestoneIcon = item.icon;
              const isExpanded = expandedIdx === idx;
              return (
                <div
                  key={idx}
                  className={`glass-panel rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isExpanded
                      ? "border-[#00E5FF]/40 bg-white/[0.03]"
                      : "border-white/5 bg-transparent"
                  }`}
                >
                  <button
                    onClick={() => toggleExpand(idx)}
                    className="w-full flex items-center justify-between p-5 text-left focus:outline-none cursor-pointer group"
                  >
                    <div className="flex items-center space-x-3.5">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-colors duration-300 ${
                          isExpanded
                            ? "bg-[#00E5FF]/20 border-[#00E5FF] text-[#00E5FF]"
                            : "bg-white/5 border-white/5 text-slate-400 group-hover:border-white/20 group-hover:text-white"
                        }`}
                      >
                        <MilestoneIcon size={16} />
                      </div>
                      <div>
                        <h4 className="font-space font-bold text-sm md:text-base text-white group-hover:text-[#00E5FF] transition-colors duration-300">
                          {item.title}
                        </h4>
                        {item.metric && (
                          <span className="text-[10px] font-jetbrains text-[#8B5CF6] font-semibold mt-0.5 block">
                            {item.metric}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="text-slate-400 group-hover:text-white transition-colors">
                      {isExpanded ? <Minus size={16} /> : <Plus size={16} />}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-5 pb-5 pt-1 border-t border-white/5 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-inter">
                      <div className="space-y-1">
                        <span className="text-[9px] font-jetbrains text-rose-400 font-bold uppercase tracking-wider block">
                          Problem
                        </span>
                        <p className="text-slate-300 leading-relaxed">
                          {item.problem}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[9px] font-jetbrains text-cyan-400 font-bold uppercase tracking-wider block">
                          Solution
                        </span>
                        <p className="text-slate-300 leading-relaxed">
                          {item.solution}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[9px] font-jetbrains text-emerald-400 font-bold uppercase tracking-wider block">
                          Outcome
                        </span>
                        <p className="text-slate-300 leading-relaxed">
                          {item.outcome}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
