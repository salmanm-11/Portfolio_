import { GraduationCap, Award, Briefcase, FileCode, Target, MapPin } from "lucide-react";

const TIMELINE_DATA = [
  {
    icon: GraduationCap,
    category: "Education",
    title: "Bachelor of Business Administration (BBA)",
    subtitle: "University of Kerala",
    description: "Developed comprehensive foundations in operational management, corporate finance, market economics, and applied business statistics.",
  },
  {
    icon: Award,
    category: "Certification",
    title: "Certified Data Analyst",
    subtitle: "Datamites & IABAC Certified (Global Standard)",
    description: "Mastered Power BI dashboards, advanced time-intelligence DAX queries, relational SQL data modeling, ETL architectures, and Python statistics.",
  },
  {
    icon: Briefcase,
    category: "Industry Experience",
    title: "Data Analyst Intern",
    subtitle: "Rubixe, Bangalore",
    description: "Engineered automated report pipelines in Power Query, refactored SQL queries (40% faster execution), and deployed 8+ corporate BI executive dashboards.",
  },
  {
    icon: FileCode,
    category: "Enterprise Analytics Projects",
    title: "End-to-End Analytics Case Studies",
    subtitle: "Customer Segmentation & Healthcare Analytics",
    description: "Built K-Means clustering models in Python (+24% marketing ROI), emergency admission dashboards (-18% wait times), and proactive churn indicators.",
  },
  {
    icon: Target,
    category: "Strategic Career Focus",
    title: "Senior Data Analyst & BI Lead",
    subtitle: "Data-Driven Strategic Impact",
    description: "Aiming to build scalable automated data pipelines, unify fragmented business data, and empower C-level executives with high-fidelity analytical clarity.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 px-6 md:px-12 lg:px-20 border-t border-white/5 bg-[#040718] z-10"
    >
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Title Heading */}
        <div className="text-center md:text-left">
          <p className="text-xs font-jetbrains text-[#00E5FF] uppercase tracking-widest font-semibold mb-2">
            01 / Background & Identity
          </p>
          <h2 className="text-3xl md:text-4xl font-space font-bold text-white">
            A Little About Me
          </h2>
          <div className="w-12 h-[2px] bg-[#00E5FF] mt-4 mx-auto md:mx-0" />
        </div>

        {/* Featured Personal Bio Card */}
        <div className="relative rounded-3xl p-6 sm:p-8 md:p-10 glass-panel border border-white/10 bg-gradient-to-br from-[#0a1029]/90 via-[#070b1e]/90 to-[#040718]/95 backdrop-blur-2xl shadow-2xl overflow-hidden">
          {/* Subtle Ambient Radial Glows */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#00E5FF]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#8B5CF6]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-6">
            {/* Header: Greeting & Location Badges */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div className="flex items-center space-x-3.5">
                <div className="relative w-12 h-12 rounded-2xl overflow-hidden border border-[#00E5FF]/40 shadow-lg shadow-[#00E5FF]/10 flex-shrink-0">
                  <img
                    src="/unnamed (1).jpg"
                    alt="Salman Mohammed M"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="font-space font-bold text-xl sm:text-2xl text-white">
                      Hey, I’m Salman Mohammed M
                    </h3>
                    <span className="text-xl select-none">👋</span>
                  </div>
                  <span className="text-xs font-jetbrains text-[#00E5FF] font-medium">
                    Data Analyst &bull; BI Developer &bull; Creative Technologist
                  </span>
                </div>
              </div>

              {/* Journey Route Pill Badge */}
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-inter text-slate-300 shadow-sm">
                <MapPin size={13} className="text-emerald-400" />
                <span className="text-emerald-400 font-semibold">Trivandrum, Kerala</span>
                <span className="text-[#00E5FF]">&rarr;</span>
                <span className="text-cyan-300 font-semibold">Bangalore, Karnataka</span>
              </div>
            </div>

            {/* Personal Bio Story Paragraphs */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-8 space-y-4 text-sm sm:text-base text-slate-300 font-inter leading-relaxed">
                <p>
                  Originally from <strong className="text-white">Trivandrum, Kerala 🌴</strong> and currently building my career in <strong className="text-white">Bangalore</strong>, I bring a unique dual perspective to problem solving: the rigorous statistical lens of a certified data analyst coupled with the architectural execution of a software developer.
                </p>
                <p>
                  I enjoy turning raw, messy business numbers into crystal-clear stories. Whether formulating complex time-intelligence DAX measures in Power BI, refactoring database queries in SQL, or building automated Python ETL workflows, I believe in <span className="text-[#00E5FF] font-medium">clarity over complexity</span> and delivering insights that drive actual revenue and operational efficiency.
                </p>
                <p>
                  Outside data modeling, I am a passionate creator who enjoys <span className="text-[#8B5CF6] font-medium">music</span>, creative design, exploring new technologies, and building full-stack software systems. Staying grounded and continuously expanding my technical horizon are the pillars of my work.
                </p>
              </div>

              {/* Quick Persona Highlights */}
              <div className="lg:col-span-4 p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3.5">
                <h4 className="font-space font-bold text-xs uppercase tracking-wider text-white flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] animate-pulse" />
                  What Drives Me
                </h4>

                <div className="flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-[#00E5FF]/10 border border-[#00E5FF]/25 text-[#00E5FF] text-xs font-inter">
                    📊 Data Storytelling
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-[#8B5CF6]/10 border border-[#8B5CF6]/25 text-[#8B5CF6] text-xs font-inter">
                    💻 AI & Tech Systems
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-inter">
                    🚀 Continuous Mastery
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-rose-500/10 border border-rose-500/25 text-rose-400 text-xs font-inter">
                    🎧 Music & Rhythm
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-inter">
                    🧭 Travel & Exploring
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs font-inter">
                    ⚡ Engineering Rigor
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Career Milestones & Stats Subheading */}
        <div className="text-center md:text-left pt-4">
          <p className="text-xs font-jetbrains text-[#8B5CF6] uppercase tracking-widest font-semibold mb-1">
            Career Pathway
          </p>
          <h3 className="text-2xl md:text-3xl font-space font-bold text-white">
            Professional Journey & Core Metrics
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Timeline - Left 7 Columns */}
          <div className="lg:col-span-7 relative pl-8 border-l border-white/10 space-y-10">
            <div className="absolute left-[-1px] top-0 bottom-0 w-[1px] bg-gradient-to-b from-[#00E5FF] via-[#8B5CF6] to-transparent" />

            {TIMELINE_DATA.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="relative group">
                  <div className="absolute left-[-41px] top-1.5 w-6 h-6 rounded-full bg-[#030510] border border-white/15 flex items-center justify-center group-hover:border-[#00E5FF] transition-colors duration-300 shadow-lg shadow-black/80 overflow-hidden">
                    {item.subtitle.includes("Rubixe") ? (
                      <img
                        src="/rubixe-favicon.png"
                        alt="Rubixe"
                        className="w-3.5 h-3.5 object-contain"
                      />
                    ) : (
                      <Icon size={12} className="text-slate-400 group-hover:text-[#00E5FF] transition-colors duration-300" />
                    )}
                  </div>

                  <div className="glass-panel glass-panel-hover p-5 rounded-2xl border border-white/5 relative">
                    <span className="text-[10px] font-jetbrains text-[#8B5CF6] uppercase font-bold tracking-wider mb-1 block">
                      {item.category}
                    </span>
                    <h3 className="text-base md:text-lg font-space font-bold text-white group-hover:text-[#00E5FF] transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-400 font-jetbrains mb-2">
                      {item.subtitle}
                    </p>
                    <p className="text-xs md:text-sm text-slate-300/80 font-inter leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Stats Cards - Right 5 Columns */}
          <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-28">
            <h3 className="font-space font-bold text-lg text-white mb-3">
              Impact Overview
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="glass-panel p-5 rounded-2xl border border-white/5">
                <span className="text-xs text-slate-400 font-inter">Industry Experience</span>
                <span className="text-3xl font-jetbrains font-bold text-[#00E5FF] mt-1.5 block">
                  6+ Mo
                </span>
                <span className="text-[10px] text-slate-400 font-inter">Rubixe Internship</span>
              </div>

              <div className="glass-panel p-5 rounded-2xl border border-white/5">
                <span className="text-xs text-slate-400 font-inter">Dashboards</span>
                <span className="text-3xl font-jetbrains font-bold text-[#8B5CF6] mt-1.5 block">
                  8+
                </span>
                <span className="text-[10px] text-slate-400 font-inter">Active BI Reports</span>
              </div>

              <div className="glass-panel p-5 rounded-2xl border border-white/5">
                <span className="text-xs text-slate-400 font-inter">Records Processed</span>
                <span className="text-3xl font-jetbrains font-bold text-white mt-1.5 block">
                  5,000+
                </span>
                <span className="text-[10px] text-slate-400 font-inter">Validated via SQL/ETL</span>
              </div>

              <div className="glass-panel p-5 rounded-2xl border border-white/5">
                <span className="text-xs text-slate-400 font-inter">Query Optimization</span>
                <span className="text-3xl font-jetbrains font-bold text-emerald-400 mt-1.5 block">
                  40%
                </span>
                <span className="text-[10px] text-slate-400 font-inter">Faster Executions</span>
              </div>
            </div>

            {/* Credential Standard Banner */}
            <div className="glass-panel p-5 rounded-2xl border border-white/10 relative overflow-hidden bg-gradient-to-r from-[#030510] to-[#0c1433]">
              <div className="text-xs text-slate-400 font-inter">Professional Credential Standards</div>
              <h4 className="text-white font-space font-bold mt-1 text-sm md:text-base">
                IABAC & NASSCOM FutureSkills Prime Certified
              </h4>
              <p className="text-[11px] text-slate-300 font-inter mt-1.5 leading-relaxed">
                Formally assessed against European standards and India’s NSQF Level 5 competency framework in statistical logic, relational SQL database structures, and business intelligence architecture.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
