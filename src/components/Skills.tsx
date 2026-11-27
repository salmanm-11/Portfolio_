import { useState } from "react";
import { BarChart, Database, Terminal, FileText, CheckCircle2, Star, Cpu } from "lucide-react";

interface SkillDetail {
  level: "Expert" | "Advanced" | "Intermediate";
  experience: string;
  description: string;
  exampleProject: string;
}

const SKILL_DETAILS: Record<string, SkillDetail> = {
  // BI
  "Power BI": {
    level: "Expert",
    experience: "6+ Months Active & 8+ Dashboards",
    description: "Architecting corporate dashboards with complex multi-table relational modeling, custom bookmarks, parameter fields, and Row-Level Security (RLS).",
    exampleProject: "Hospital Analytics & Customer Insights Dashboards"
  },
  "Tableau": {
    level: "Intermediate",
    experience: "Academic & Personal Case Studies",
    description: "Designing regional sales worksheets, cohort groupings, calculated fields, and interactive executive stories.",
    exampleProject: "Regional Sales Performance Map"
  },
  "DAX": {
    level: "Advanced",
    experience: "6+ Months Active Formulation",
    description: "Authoring advanced time-intelligence calculations, dynamic measures, filter variables, and rolling averages with CALCULATE and FILTER.",
    exampleProject: "Rubixe KPI MoM Growth Metrics"
  },
  // Data
  "SQL": {
    level: "Expert",
    experience: "1+ Years Active Querying",
    description: "Constructing modular Common Table Expressions (CTEs), window functions, subqueries, table indexing, and query plan optimizations.",
    exampleProject: "Hospital Data Ingestion & Rubixe Optimization"
  },
  "MySQL": {
    level: "Advanced",
    experience: "1+ Years Database Design",
    description: "Creating structured relational schemas, foreign key constraints, indexing strategies, and optimized transaction queries.",
    exampleProject: "Customer Data Structuring"
  },
  "MongoDB": {
    level: "Intermediate",
    experience: "Project Applications",
    description: "Developing flexible NoSQL document schemas, aggregation pipelines, and document-level queries.",
    exampleProject: "Patient Survey & Unstructured Data Store"
  },
  "Power Query": {
    level: "Expert",
    experience: "6+ Months Automated ETL",
    description: "Automating row cleaning, source merging, column pivots, regex replacements, and conditional data type casting.",
    exampleProject: "Rubixe Automated Daily Ingestion"
  },
  "ETL Pipelines": {
    level: "Advanced",
    experience: "6+ Months Pipeline Engineering",
    description: "Engineering automated data extraction pipelines retrieving raw Excel/CSV formats, resolving quality issues, and delivering clean analytical data.",
    exampleProject: "Monthly Enterprise BI Data Syncs"
  },
  // Programming
  "Python": {
    level: "Advanced",
    experience: "1+ Years Active Writing",
    description: "Developing modular scripts for machine learning clustering, handling missing values, calculating statistical distributions, and automated file transforms.",
    exampleProject: "Customer Segmentation K-Means Model"
  },
  "Pandas": {
    level: "Advanced",
    experience: "1+ Years Active Writing",
    description: "Manipulating multi-index DataFrames, pivot tables, data wrangling, grouping, merges, and outlier detections.",
    exampleProject: "E-Commerce User Cohort Analysis"
  },
  "NumPy": {
    level: "Intermediate",
    experience: "1+ Years Numerical Computing",
    description: "Performing multi-dimensional array operations, mathematical matrix transformations, and statistical calculations.",
    exampleProject: "Patient Demographics & Mathematical Projections"
  },
  "Scikit-Learn": {
    level: "Advanced",
    experience: "Clustering & Classification",
    description: "Feature scaling, silhouette score optimization, K-Means clustering, and predictive customer lifetime value modeling.",
    exampleProject: "Customer Behavioral Segmentation"
  },
  // Analytics
  "Advanced Excel": {
    level: "Expert",
    experience: "2+ Years Active Modeling",
    description: "Building nested XLOOKUP / INDEX-MATCH formulas, dynamic financial grids, pivot tables, and automated spreadsheet reconciliations.",
    exampleProject: "Executive Financial KPI Models"
  },
  "Dashboard Development": {
    level: "Expert",
    experience: "8+ Corporate Templates",
    description: "Applying cognitive ergonomics, visual hierarchy, color psychology, and responsive layouts for seamless executive navigation.",
    exampleProject: "Executive Operations Dashboard Suite"
  },
  "KPI Reporting": {
    level: "Expert",
    experience: "6+ Months Industry Tasks",
    description: "Synthesizing high-level business goals into precise, measurable tracking parameters and variance alert indicators.",
    exampleProject: "Corporate Sales & Operational Performance"
  },
  "Data Cleaning": {
    level: "Expert",
    experience: "1+ Years Production Data",
    description: "Resolving inconsistent schemas, null values, trailing spaces, duplicate records, and normalizing categorical values with 99.5%+ accuracy.",
    exampleProject: "Multi-Source Customer Data Preparation"
  },
  "Statistical Analysis": {
    level: "Advanced",
    experience: "Applied Analytics",
    description: "Conducting hypothesis testing, variance matrices, regression analyses, correlation distributions, and trend projections.",
    exampleProject: "Marketing Campaign Conversion Analysis"
  },
  "Business Reporting": {
    level: "Expert",
    experience: "Executive Stakeholder Reviews",
    description: "Translating granular technical query results into concise, actionable executive presentations and strategic recommendations.",
    exampleProject: "Weekly Rubixe Executive Briefings"
  },
  // Advanced Tools & Systems
  "Full-Stack Software Architecture": {
    level: "Advanced",
    experience: "Multiple Production Systems",
    description: "Architecting standalone desktop systems (Electron), mobile apps (Capacitor), and responsive web platforms with SQLite and cloud sync.",
    exampleProject: "Orbit ERP & Martial Arts Academy System"
  },
  "SQLite & Local Caching": {
    level: "Expert",
    experience: "Desktop & Offline-First Systems",
    description: "Designing lightweight, sub-millisecond local-first embedded databases with automated backup routines.",
    exampleProject: "Desire Martial Arts Academy Local Database"
  }
};

const CATEGORIES = [
  {
    name: "Business Intelligence",
    icon: BarChart,
    color: "text-[#00E5FF] border-[#00E5FF]/20",
    skills: ["Power BI", "Tableau", "DAX"]
  },
  {
    name: "Data & Storage Management",
    icon: Database,
    color: "text-[#8B5CF6] border-[#8B5CF6]/20",
    skills: ["SQL", "MySQL", "MongoDB", "Power Query", "ETL Pipelines"]
  },
  {
    name: "Programming & Machine Learning",
    icon: Terminal,
    color: "text-[#3B82F6] border-[#3B82F6]/20",
    skills: ["Python", "Pandas", "NumPy", "Scikit-Learn"]
  },
  {
    name: "Analytics & Applied Methods",
    icon: FileText,
    color: "text-emerald-400 border-emerald-400/20",
    skills: [
      "Advanced Excel",
      "Dashboard Development",
      "KPI Reporting",
      "Data Cleaning",
      "Statistical Analysis",
      "Business Reporting"
    ]
  },
  {
    name: "Systems & Technical Tooling",
    icon: Cpu,
    color: "text-amber-400 border-amber-400/20",
    skills: [
      "Full-Stack Software Architecture",
      "SQLite & Local Caching"
    ]
  }
];

export default function Skills() {
  const [selectedSkill, setSelectedSkill] = useState<string>("Power BI");

  const skillInfo = SKILL_DETAILS[selectedSkill] || {
    level: "Expert",
    experience: "1+ Years",
    description: "Professional proficiency and applications.",
    exampleProject: "Portfolio Project"
  };

  return (
    <section
      id="skills"
      className="relative py-24 px-6 md:px-12 lg:px-20 border-t border-white/5 bg-[#030510] z-10"
    >
      <div className="max-w-6xl mx-auto">
        {/* Title Heading */}
        <div className="text-center md:text-left mb-16">
          <p className="text-xs font-jetbrains text-[#00E5FF] uppercase tracking-widest font-semibold mb-2">
            02 / Analytics Skill Galaxy
          </p>
          <h2 className="text-3xl md:text-4xl font-space font-bold text-white">
            Core Competencies & Tools
          </h2>
          <div className="w-12 h-[2px] bg-[#00E5FF] mt-4 mx-auto md:mx-0" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Skill Groups - Left 7 Columns */}
          <div className="lg:col-span-7 space-y-5">
            {CATEGORIES.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <div
                  key={idx}
                  className={`glass-panel p-5 rounded-2xl border ${cat.color} shadow-lg`}
                >
                  <div className="flex items-center space-x-2.5 mb-3.5">
                    <Icon size={17} />
                    <h3 className="font-space font-bold text-xs md:text-sm text-white uppercase tracking-wider">
                      {cat.name}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <button
                        key={skill}
                        onMouseEnter={() => setSelectedSkill(skill)}
                        onClick={() => setSelectedSkill(skill)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-medium font-inter transition-all duration-200 cursor-pointer border ${
                          selectedSkill === skill
                            ? "bg-gradient-to-r from-[#00E5FF]/20 to-[#8B5CF6]/20 border-[#00E5FF] text-white shadow-md shadow-[#00E5FF]/10 scale-102"
                            : "bg-white/5 border-white/5 text-slate-300 hover:border-white/20 hover:text-white"
                        }`}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Skill Detail Pane - Right 5 Columns */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="glass-panel p-6 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden bg-gradient-to-br from-[#080d22] to-[#040816]">
              <div className="absolute top-[-30px] right-[-30px] w-24 h-24 bg-[#00E5FF]/10 rounded-full blur-xl pointer-events-none" />
              <div className="absolute bottom-[-30px] left-[-30px] w-24 h-24 bg-[#8B5CF6]/10 rounded-full blur-xl pointer-events-none" />

              <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/5">
                <h3 className="font-space font-bold text-lg md:text-xl text-white">
                  {selectedSkill}
                </h3>
                <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-[#00E5FF]/10 border border-[#00E5FF]/20">
                  <Star size={12} className="text-[#00E5FF] fill-[#00E5FF]" />
                  <span className="text-[10px] font-jetbrains text-[#00E5FF] font-bold">
                    {skillInfo.level}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <span className="text-[9px] font-jetbrains text-slate-400 uppercase tracking-wider block">
                    Active Proficiency
                  </span>
                  <span className="text-xs font-semibold text-white font-inter">
                    {skillInfo.experience}
                  </span>
                </div>

                <div>
                  <span className="text-[9px] font-jetbrains text-slate-400 uppercase tracking-wider block mb-1">
                    Professional Application
                  </span>
                  <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-inter">
                    {skillInfo.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-white/5">
                  <span className="text-[9px] font-jetbrains text-slate-400 uppercase tracking-wider block mb-1.5">
                    Example Deliverable
                  </span>
                  <div className="flex items-center space-x-2 text-white">
                    <CheckCircle2 size={14} className="text-[#8B5CF6] flex-shrink-0" />
                    <span className="text-xs font-semibold font-space">
                      {skillInfo.exampleProject}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5 text-center">
              <p className="text-[11px] text-slate-400 font-inter">
                💡 Hover or click any skill on the left to inspect practical implementation depth.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
