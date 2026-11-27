import { useState } from "react";
import { TrendingUp, CheckCircle2, Info, Layers, ExternalLink, Code } from "lucide-react";

interface Project {
  id: number;
  title: string;
  category: "analytics" | "software";
  image: string;
  tags: string[];
  impactMetric: string;
  impactDesc: string;
  problem: string;
  solution: string;
  outcome: string;
  githubUrl?: string;
  liveUrl?: string;
}

const PROJECTS_DATA: Project[] = [
  // 1. Data Analytics Project 1
  {
    id: 1,
    title: "Customer Segmentation & Behavioral ML Model",
    category: "analytics",
    image: "/project1.png",
    tags: ["Python", "K-Means", "Pandas", "Scikit-Learn", "Matplotlib"],
    impactMetric: "+24% ROI",
    impactDesc: "Targeted Marketing Conversion",
    problem: "Unfocused marketing blasts resulted in high customer acquisition costs (CAC) and declining conversion ratios across varied user demographics.",
    solution: "Engineered an unsupervised machine learning pipeline in Python using K-Means clustering. Analyzed transaction frequencies, recency, and customer lifetime value (CLV) to segment customers into 5 distinct behavioral profiles.",
    outcome: "Empowered the marketing team to launch hyper-targeted email sequences, boosting campaign purchase conversions by 24% while cutting overall acquisition spend.",
    githubUrl: "https://github.com/salmanm-11/customer-segmentation"
  },
  // 2. Data Analytics Project 2
  {
    id: 2,
    title: "Hospital Medical Operations & Admission Analytics",
    category: "analytics",
    image: "/project2.png",
    tags: ["Power BI", "SQL", "DAX", "Power Query", "Data Modeling"],
    impactMetric: "-18% Wait Time",
    impactDesc: "Optimized Patient Admission Flow",
    problem: "Hospital operations suffered chronic bottlenecks during peak emergency hours, resulting in excessive patient wait times and nursing staff scheduling conflicts.",
    solution: "Engineered robust SQL pipelines to ingest and transform 2,000+ patient records, designed star-schema relational schemas, and built an executive Power BI tracking dashboard featuring department flow models.",
    outcome: "Identified high-traffic hours and departments in need of dynamic staffing. Shift scheduling adjustments led to a documented 18% reduction in emergency patient wait times.",
    githubUrl: "https://github.com/salmanm-11/hospital-analytics"
  },
  // 3. Data Analytics Project 3
  {
    id: 3,
    title: "Customer Data Insights & Churn Prevention System",
    category: "analytics",
    image: "/project3.png",
    tags: ["Power BI", "DAX", "Advanced Excel", "SQL", "Automated ETL"],
    impactMetric: "+15% Retention",
    impactDesc: "Proactive Churn Mitigation",
    problem: "Account managers had zero visibility into account health indicators and reorder cycles, leading to unpredictable monthly client drop-offs.",
    solution: "Consolidated multi-source customer data across 5,000+ transactions using Excel and Power Query. Built real-time Power BI reporting with custom DAX churn alert indicators flagging at-risk customers.",
    outcome: "Sales representatives proactively engaged flagged at-risk clients before contract expiration, preventing account attrition and boosting retention by 15%.",
    githubUrl: "https://github.com/salmanm-11/customer-insights"
  },
  // 4. Advanced Technical Software 1
  {
    id: 4,
    title: "Orbit ERP — Enterprise Subscription Platform",
    category: "software",
    image: "/project1.png",
    tags: ["React 18", "TypeScript", "Node.js", "SQLite", "Supabase", "Electron"],
    impactMetric: "Zero Downtime",
    impactDesc: "Offline-First Local Cache Architecture",
    problem: "Operations faced heavy data entry bottlenecks, manual billing calculations, and uncoordinated dispatch runs across field drivers.",
    solution: "Architected a full-fledged enterprise subscription and operations platform. Built recurring subscription state machines, dynamic pro-rata calendar billing, automated WhatsApp receipt dispatch, and multi-zone delivery clustering.",
    outcome: "Successfully unified client subscriptions, delivery runs, and vendor ledgers into a sub-millisecond local-first desktop and mobile software suite.",
    githubUrl: "https://github.com/salmanm-11"
  },
  // 5. Advanced Technical Software 2
  {
    id: 5,
    title: "Martial Arts Academy Management System",
    category: "software",
    image: "/project2.png",
    tags: ["React 19", "TypeScript", "Electron", "SQLite", "Tailwind CSS", "Excel Sync"],
    impactMetric: "100% Offline",
    impactDesc: "Local Native Windows Desktop System",
    problem: "Physical academy needed complete operational autonomy to manage student admissions, belt rankings, and membership renewals with zero internet dependency.",
    solution: "Engineered an offline-first Windows desktop application powered by SQLite (`better-sqlite3`). Integrated Excel data sync, membership color-coded expiry alerts, hardware license activation, and 1-click ZIP backups.",
    outcome: "Streamlined student enrollment, eliminated expired membership discrepancies, and delivered secure, automated records management for Desire Martial Arts Academy.",
    githubUrl: "https://github.com/salmanm-11"
  },
  // 6. Advanced Technical Software 3
  {
    id: 6,
    title: "ATS MAXIMA ⚡ — Resume Intelligence Engine",
    category: "software",
    image: "/project3.png",
    tags: ["React", "Vite", "PDF.js", "Mammoth .docx", "Gemini AI", "Google X-Y-Z"],
    impactMetric: "95%+ Score",
    impactDesc: "Recruiter-Grade ATS Match Optimizer",
    problem: "Job seekers struggle with opaque applicant tracking algorithms and passive bullet phrasing that fails initial recruiter screening.",
    solution: "Created an intelligent resume diagnostic engine that parses PDF/Word resumes against target Job Descriptions, identifies skill gaps, and auto-restructures bullets into Google's quantifiable X-Y-Z format.",
    outcome: "Empowers candidates with deterministic 95%+ ATS scoring, tailored cover letters, and formatted 1-click ATS-safe exports.",
    githubUrl: "https://github.com/salmanm-11"
  }
];

export default function Projects() {
  const [filter, setFilter] = useState<"all" | "analytics" | "software">("all");
  const [activeProject, setActiveProject] = useState<number | null>(null);

  const filteredProjects = PROJECTS_DATA.filter((p) => {
    if (filter === "all") return true;
    return p.category === filter;
  });

  return (
    <section
      id="projects"
      className="relative py-24 px-6 md:px-12 lg:px-20 border-t border-white/5 bg-[#030510] z-10"
    >
      <div className="max-w-6xl mx-auto">
        {/* Title Heading */}
        <div className="text-center md:text-left mb-10">
          <p className="text-xs font-jetbrains text-[#00E5FF] uppercase tracking-widest font-semibold mb-2">
            04 / Portfolio Showcases
          </p>
          <h2 className="text-3xl md:text-4xl font-space font-bold text-white">
            Featured Analytics & Technical Works
          </h2>
          <div className="w-12 h-[2px] bg-[#00E5FF] mt-4 mx-auto md:mx-0" />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 mb-12">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-full text-xs font-space font-semibold transition-all duration-200 cursor-pointer ${
              filter === "all"
                ? "bg-[#00E5FF] text-[#030510] shadow-lg shadow-[#00E5FF]/25"
                : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
            }`}
          >
            All Showcases ({PROJECTS_DATA.length})
          </button>

          <button
            onClick={() => setFilter("analytics")}
            className={`px-4 py-2 rounded-full text-xs font-space font-semibold transition-all duration-200 cursor-pointer ${
              filter === "analytics"
                ? "bg-[#00E5FF] text-[#030510] shadow-lg shadow-[#00E5FF]/25"
                : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
            }`}
          >
            📊 Data Analytics & BI (3)
          </button>

          <button
            onClick={() => setFilter("software")}
            className={`px-4 py-2 rounded-full text-xs font-space font-semibold transition-all duration-200 cursor-pointer ${
              filter === "software"
                ? "bg-[#8B5CF6] text-white shadow-lg shadow-[#8B5CF6]/25"
                : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
            }`}
          >
            ⚙️ Enterprise Software & Tools (3)
          </button>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((proj) => {
            const isHovered = activeProject === proj.id;
            return (
              <div
                key={proj.id}
                onMouseEnter={() => setActiveProject(proj.id)}
                onMouseLeave={() => setActiveProject(null)}
                className="relative rounded-3xl overflow-hidden glass-panel border border-white/5 flex flex-col h-[520px] transition-all duration-300 group hover:border-[#00E5FF]/30"
              >
                {/* Project Image Frame */}
                <div className="relative w-full h-[200px] overflow-hidden bg-[#070b1e] border-b border-white/5">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover transition-transform duration-500 scale-100 group-hover:scale-105 brightness-[0.82] group-hover:brightness-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030510]/80 via-transparent to-transparent" />

                  {/* Category Pill */}
                  <div className="absolute top-4 left-4 px-2.5 py-1 rounded-lg bg-[#030510]/80 border border-white/10 text-[10px] font-jetbrains text-slate-300 backdrop-blur-md">
                    {proj.category === "analytics" ? "DATA ANALYTICS" : "SOFTWARE SYSTEM"}
                  </div>

                  {/* Impact Metric Badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-xl bg-[#080d22] border border-[#00E5FF]/30 text-[#00E5FF] font-jetbrains font-bold text-xs shadow-lg flex items-center space-x-1 backdrop-blur-md">
                    <TrendingUp size={12} />
                    <span>{proj.impactMetric}</span>
                  </div>
                </div>

                {/* Project Content Body */}
                <div className="p-6 flex-1 flex flex-col justify-between relative overflow-hidden">
                  <div>
                    <span className="text-[9px] font-jetbrains text-slate-400 uppercase tracking-widest block mb-1">
                      {proj.impactDesc}
                    </span>
                    <h3 className="font-space font-bold text-base md:text-lg text-white group-hover:text-[#00E5FF] transition-colors duration-300 line-clamp-2">
                      {proj.title}
                    </h3>

                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {proj.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md bg-white/5 border border-white/5 text-slate-300 text-[10px] font-inter font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Normal Static Hint */}
                  <div className="flex items-center space-x-1.5 text-slate-400 text-xs font-inter mt-4 group-hover:opacity-0 transition-opacity duration-300">
                    <Info size={13} className="text-[#8B5CF6]" />
                    <span>Hover card for strategic case details</span>
                  </div>

                  {/* Slide-Up Hover Panel */}
                  <div
                    className={`absolute inset-0 bg-[#080e28] p-6 flex flex-col justify-between z-20 border-t border-[#00E5FF]/20 transition-all duration-300 ${
                      isHovered
                        ? "translate-y-0 opacity-100"
                        : "translate-y-full opacity-0 pointer-events-none"
                    }`}
                  >
                    <div className="space-y-3 overflow-y-auto pr-1">
                      <h4 className="font-space font-bold text-xs text-[#00E5FF] flex items-center space-x-1.5">
                        <CheckCircle2 size={13} />
                        <span>Executive Summary & Impact</span>
                      </h4>

                      <div className="space-y-0.5">
                        <span className="text-[8px] font-jetbrains text-rose-400 font-bold uppercase tracking-wider block">
                          Problem
                        </span>
                        <p className="text-[11px] text-slate-300 font-inter leading-relaxed">
                          {proj.problem}
                        </p>
                      </div>

                      <div className="space-y-0.5">
                        <span className="text-[8px] font-jetbrains text-cyan-400 font-bold uppercase tracking-wider block">
                          Solution
                        </span>
                        <p className="text-[11px] text-slate-300 font-inter leading-relaxed">
                          {proj.solution}
                        </p>
                      </div>

                      <div className="space-y-0.5">
                        <span className="text-[8px] font-jetbrains text-emerald-400 font-bold uppercase tracking-wider block">
                          Outcome
                        </span>
                        <p className="text-[11px] text-slate-300 font-inter leading-relaxed">
                          {proj.outcome}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-white/5">
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center space-x-1.5 py-1.5 rounded-lg border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white text-[11px] font-space font-semibold transition-colors cursor-pointer"
                      >
                        <Code size={12} />
                        <span>Source Code</span>
                      </a>

                      <a
                        href="#contact"
                        className="flex items-center justify-center space-x-1.5 py-1.5 rounded-lg border border-[#00E5FF]/30 hover:border-[#00E5FF] bg-[#00E5FF]/10 text-[#00E5FF] text-[11px] font-space font-semibold transition-colors cursor-pointer"
                      >
                        <ExternalLink size={12} />
                        <span>Inquire Details</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
