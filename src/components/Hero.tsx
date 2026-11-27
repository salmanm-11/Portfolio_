import { useEffect, useState, useRef } from "react";
import { ArrowRight, Download, BarChart2, Database, Code, ShieldCheck } from "lucide-react";

const TYPING_ROLES = [
  "Certified Data Analyst",
  "Power BI Developer",
  "Business Intelligence Specialist",
  "SQL & ETL Pipeline Architect",
  "Python Analytics Professional",
  "Business Acumen & Strategy Consultant",
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const tiltRef = useRef<HTMLDivElement>(null);

  // Smooth typing effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullText = TYPING_ROLES[roleIdx];
    const speed = isDeleting ? 28 : 75;

    if (!isDeleting && typedText === currentFullText) {
      timer = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && typedText === "") {
      setIsDeleting(false);
      setRoleIdx((prev) => (prev + 1) % TYPING_ROLES.length);
    } else {
      timer = setTimeout(() => {
        setTypedText(
          isDeleting
            ? currentFullText.substring(0, typedText.length - 1)
            : currentFullText.substring(0, typedText.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIdx]);

  // Card mouse tilt effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = tiltRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((centerY - y) / centerY) * 12;
    const rotateY = ((x - centerX) / centerX) * 12;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    const card = tiltRef.current;
    if (!card) return;
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  };

  const scrollSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center justify-center pt-28 pb-20 px-6 md:px-12 lg:px-20 overflow-hidden z-10"
    >
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Side: Headline & CTAs */}
        <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
          <div className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full bg-[#00E5FF]/5 border border-[#00E5FF]/20 w-fit backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#00E5FF] animate-ping" />
            <span className="text-xs font-jetbrains text-[#00E5FF] uppercase tracking-wider font-semibold">
              Available for Full-time Roles & Contracts
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-space font-extrabold tracking-tight text-white leading-[1.12]">
            Hi, I&apos;m <br />
            <span className="bg-gradient-to-r from-white via-[#00E5FF] to-[#8B5CF6] bg-clip-text text-transparent">
              Salman Mohammed M
            </span>
          </h1>

          {/* Typing Role Box */}
          <div className="h-9 md:h-11 flex items-center text-lg md:text-xl lg:text-2xl font-space font-medium text-slate-300">
            <span>I specialize as a&nbsp;</span>
            <span className="text-[#00E5FF] font-bold border-r-2 border-[#00E5FF] pr-1.5 animate-pulse">
              {typedText}
            </span>
          </div>

          <p className="text-sm md:text-base text-slate-300/90 font-inter max-w-xl leading-relaxed">
            Transforming Complex Raw Data into Actionable Business Intelligence. Dual-competency professional combining <strong>certified data analytics</strong> (Power BI, SQL, Python, DAX) with <strong>full-stack software systems engineering</strong> to drive high-impact executive decision-making.
          </p>

          {/* Metric Badges Ribbon */}
          <div className="grid grid-cols-3 gap-3 pt-2 max-w-lg">
            <div className="p-3 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm">
              <span className="text-xl md:text-2xl font-jetbrains font-bold text-[#00E5FF] block">8+</span>
              <span className="text-[11px] text-slate-400 font-inter">BI Dashboards Built</span>
            </div>
            <div className="p-3 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm">
              <span className="text-xl md:text-2xl font-jetbrains font-bold text-[#8B5CF6] block">-40%</span>
              <span className="text-[11px] text-slate-400 font-inter">Query Execution Time</span>
            </div>
            <div className="p-3 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm">
              <span className="text-xl md:text-2xl font-jetbrains font-bold text-emerald-400 block">100%</span>
              <span className="text-[11px] text-slate-400 font-inter">ETL Data Accuracy</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 pt-3">
            <button
              onClick={() => scrollSection("projects")}
              className="flex items-center space-x-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#3B82F6] hover:from-[#00E5FF]/90 hover:to-[#3B82F6]/90 text-[#030510] font-space font-bold text-sm shadow-xl shadow-[#00E5FF]/25 hover:shadow-[#00E5FF]/45 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Explore Analytics Projects</span>
              <ArrowRight size={16} />
            </button>

            <a
              href="/Salman_Mohammed_M_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-6 py-3.5 rounded-full bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 text-white font-space font-semibold text-sm transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer backdrop-blur-sm"
            >
              <Download size={16} />
              <span>Download Resume</span>
            </a>

            <button
              onClick={() => scrollSection("dashboard")}
              className="px-6 py-3.5 rounded-full bg-transparent border border-[#8B5CF6]/50 hover:border-[#8B5CF6] text-[#8B5CF6] hover:bg-[#8B5CF6]/10 font-space font-semibold text-sm transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
            >
              Live BI Demo
            </button>
          </div>
        </div>

        {/* Right Side: Portrait + Floating Data Objects */}
        <div className="lg:col-span-5 flex justify-center items-center relative py-10 lg:py-0">
          {/* Orbital glowing ring */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none scale-110 select-none">
            <svg className="w-[390px] h-[390px] opacity-35 animate-[spin_40s_linear_infinite]" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="46"
                fill="none"
                stroke="url(#orbitGradient)"
                strokeWidth="0.6"
                strokeDasharray="4, 6"
              />
              <defs>
                <linearGradient id="orbitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00E5FF" />
                  <stop offset="100%" stopColor="#8B5CF6" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* 3D Tilt Card containing portrait image */}
          <div
            ref={tiltRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative w-[280px] h-[360px] md:w-[320px] md:h-[410px] rounded-3xl overflow-hidden glass-panel border border-white/15 shadow-2xl transition-all duration-200 ease-out select-none flex items-center justify-center p-2.5 z-10"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-[#8B5CF6]/20 via-transparent to-[#00E5FF]/20 pointer-events-none rounded-3xl" />

            <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/5 bg-[#080d21]">
              <img
                src="/unnamed (1).jpg"
                alt="Salman Mohammed M"
                className="w-full h-full object-cover scale-105 object-top brightness-[0.96] hover:brightness-100 transition-all duration-500"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#030510] via-[#030510]/50 to-transparent opacity-85" />
            </div>
          </div>

          {/* Floating Data Widget 1: SQL Analytics */}
          <div className="absolute top-2 left-[-25px] glass-panel rounded-2xl p-3 border border-white/10 shadow-2xl max-w-[160px] hidden md:block select-none pointer-events-none z-20">
            <div className="flex items-center space-x-1.5 text-[10px] text-[#00E5FF] font-jetbrains font-bold mb-1">
              <Code size={12} />
              <span>SQL ANALYTICS</span>
            </div>
            <pre className="font-jetbrains text-[9px] text-slate-300 leading-tight">
              {`WITH MonthlyKPI AS (\n  SELECT MoM_Growth\n  FROM rubixe_sales\n)`}
            </pre>
          </div>

          {/* Floating Data Widget 2: ETL Pipeline */}
          <div className="absolute top-14 right-[-30px] glass-panel rounded-2xl p-3 border border-white/10 shadow-2xl hidden md:block select-none pointer-events-none z-20">
            <div className="flex items-center space-x-1.5 text-[#8B5CF6] font-jetbrains font-bold text-[10px] mb-1">
              <Database size={12} />
              <span>ETL PIPELINE</span>
            </div>
            <div className="text-xl font-jetbrains font-bold text-white leading-none">
              99.9%
            </div>
            <div className="text-[9px] text-slate-400 font-inter mt-0.5">
              Data Validation Rate
            </div>
          </div>

          {/* Floating Data Widget 3: KPI Dashboards */}
          <div className="absolute bottom-6 left-[-30px] glass-panel rounded-2xl p-3.5 border border-white/10 shadow-2xl hidden md:block select-none pointer-events-none z-20">
            <div className="flex items-center space-x-1.5 text-[#3B82F6] font-jetbrains font-bold text-[10px] mb-1.5">
              <BarChart2 size={12} />
              <span>POWER BI METRICS</span>
            </div>
            <div className="flex items-end space-x-1 h-7">
              <div className="w-1.5 bg-[#00E5FF]/30 h-3 rounded-sm" />
              <div className="w-1.5 bg-[#00E5FF]/50 h-5 rounded-sm" />
              <div className="w-1.5 bg-[#00E5FF]/70 h-4 rounded-sm" />
              <div className="w-1.5 bg-[#00E5FF] h-7 rounded-sm animate-pulse" />
              <div className="w-1.5 bg-[#8B5CF6] h-6 rounded-sm" />
            </div>
            <div className="text-[9px] text-slate-400 font-inter mt-1.5 text-center">
              8+ Active Deployments
            </div>
          </div>

          {/* Floating Data Widget 4: Quality Stamp */}
          <div className="absolute bottom-8 right-[-15px] glass-panel rounded-2xl p-3 border border-white/10 shadow-2xl hidden md:block select-none pointer-events-none z-20">
            <div className="flex items-center space-x-1.5 text-white">
              <ShieldCheck size={15} className="text-[#00E5FF]" />
              <span className="font-space font-bold text-[11px] tracking-wide">
                IABAC & NASSCOM
              </span>
            </div>
            <span className="text-[9px] font-jetbrains text-emerald-400 block mt-0.5">
              Gold NSQF Level 5
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
