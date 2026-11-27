import { useState } from "react";
import { Award, ShieldCheck, FileCheck, X, Calendar, BadgeCheck, Terminal, ZoomIn, ZoomOut, Maximize2, Minimize2 } from "lucide-react";

interface Certificate {
  id: number;
  title: string;
  issuer: string;
  date: string;
  verificationId: string;
  skillsVerified: string[];
  description: string;
  icon: any;
  pdfUrl: string;
}

const CERTIFICATES: Certificate[] = [
  {
    id: 1,
    title: "IABAC Certified Data Analyst",
    issuer: "International Association for Business Analytics Certification",
    date: "2026",
    verificationId: "IABAC-DA-88392",
    skillsVerified: ["Data Modeling", "Business Intelligence", "Relational SQL", "Python Statistics"],
    description: "IABAC globally recognizes professionals who meet stringent European analytical standards. Rigorous examinations validate core analytical logic and visualization frameworks.",
    icon: ShieldCheck,
    pdfUrl: "/Certified_Data_Analyst_.pdf"
  },
  {
    id: 2,
    title: "NASSCOM FutureSkills Prime Certified Data Analyst",
    issuer: "FutureSkills Prime | MeitY & NASSCOM",
    date: "03/08/2026",
    verificationId: "FSP/2026/8/10350780",
    skillsVerified: ["Data Analytics", "Statistical Analysis", "Business Intelligence", "NSQF Level 5 Competency", "Industry Data Standards"],
    description: "Gold Category (Score: 82.5%) Certified Data Analyst credential aligned to NSQF Level 5 competency standards developed by NASSCOM and approved by the Government of India.",
    icon: BadgeCheck,
    pdfUrl: "/Salman+Mohammed+M_163047372.pdf"
  },
  {
    id: 3,
    title: "Data Analyst Career Path Certification",
    issuer: "Datamites Global Institute of Data Science",
    date: "2026",
    verificationId: "DM-DA-2026-9938",
    skillsVerified: ["Power BI", "SQL Queries", "ETL Pipelines", "Statistical Modeling"],
    description: "Comprehensive data science career program featuring intensive capstone projects in customer behavior segmentation and database restructuring.",
    icon: Award,
    pdfUrl: "/Datamites Global Institute of Data Science.pdf"
  },
  {
    id: 4,
    title: "Professional Internship Certificate",
    issuer: "Rubixe - AI & Digital Transformation Solutions",
    date: "2026",
    verificationId: "RUB-DA-INT-2026",
    skillsVerified: ["Power BI Dashboards", "Power Query ETL", "SQL Optimization", "Business Reporting"],
    description: "Awarded following successful completion of a 6-month hands-on industry internship. Designed corporate reports, optimized database metrics, and modernized reporting speeds.",
    icon: FileCheck,
    pdfUrl: "/Professional Internship Certificate.pdf"
  },
  {
    id: 5,
    title: "Microsoft Python Programming Certification",
    issuer: "Microsoft",
    date: "2026",
    verificationId: "MS-PY-88391",
    skillsVerified: ["Python Scripts", "Data Structures", "Functional Programming", "Algorithm Design"],
    description: "Industry-standard certification validating competency in Python programming, file processing, debugging strategies, error handling, and core software patterns.",
    icon: Terminal,
    pdfUrl: "/Microsoft Python Programming.pdf"
  }
];

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [activeTab, setActiveTab] = useState<"details" | "preview">("details");
  const [zoom, setZoom] = useState(1.0);

  return (
    <section
      id="certifications"
      className="relative py-24 px-6 md:px-12 lg:px-20 border-t border-white/5 bg-[#030510] z-10"
    >
      <div className="max-w-6xl mx-auto">
        {/* Title Heading */}
        <div className="text-center md:text-left mb-16">
          <p className="text-xs font-jetbrains text-[#00E5FF] uppercase tracking-widest font-semibold mb-2">
            06 / Verified Credentials
          </p>
          <h2 className="text-3xl md:text-4xl font-space font-bold text-white">
            Professional Certifications & Accreditations
          </h2>
          <div className="w-12 h-[2px] bg-[#00E5FF] mt-4 mx-auto md:mx-0" />
        </div>

        {/* 3D Flip Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CERTIFICATES.map((cert) => (
            <div
              key={cert.id}
              onClick={() => {
                setSelectedCert(cert);
                setActiveTab("details");
                setZoom(1.0);
              }}
              className="perspective-1000 w-full h-[280px] cursor-pointer group"
            >
              <div className="relative w-full h-full duration-500 transform-style-3d group-hover:rotate-y-180 ease-out">
                {/* FRONT SIDE */}
                <div className="absolute inset-0 backface-hidden glass-panel p-6 rounded-3xl border border-white/5 flex flex-col justify-between bg-gradient-to-br from-[#080d22] to-[#040816]">
                  <div className="flex justify-between items-start">
                    <div className="w-11 h-11 rounded-2xl bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF] overflow-hidden relative">
                      {cert.issuer.includes("Rubixe") ? (
                        <img src="/rubixe-favicon.png" alt="Rubixe" className="w-7 h-7 object-contain" />
                      ) : cert.title.includes("IABAC") ? (
                        <img src="/iabac-cert-min.png" alt="IABAC" className="w-7 h-7 object-contain" />
                      ) : cert.title.includes("Datamites") || cert.issuer.includes("Datamites") ? (
                        <img src="/OIP.jpg" alt="Datamites" className="w-7 h-7 object-contain rounded" />
                      ) : cert.title.includes("NASSCOM") || cert.issuer.includes("NASSCOM") ? (
                        <img src="/channels4_profile.jpg" alt="NASSCOM" className="w-7 h-7 object-contain bg-white rounded p-0.5" />
                      ) : (
                        <cert.icon size={20} />
                      )}
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">{cert.date}</span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[9px] font-jetbrains text-[#8B5CF6] uppercase tracking-wider block">
                      {cert.issuer}
                    </span>
                    <h3 className="font-space font-bold text-base md:text-lg text-white">
                      {cert.title}
                    </h3>
                  </div>

                  <div className="text-[10px] font-inter text-[#00E5FF] underline">
                    Inspect Full Verification &rarr;
                  </div>
                </div>

                {/* BACK SIDE */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 glass-panel p-6 rounded-3xl border border-[#00E5FF]/30 flex flex-col justify-between bg-gradient-to-br from-[#0c1433] to-[#040816]">
                  <div>
                    <h4 className="font-space font-bold text-sm text-white mb-2">
                      Status: Active & Verified
                    </h4>
                    <p className="text-xs text-slate-300 font-inter leading-relaxed line-clamp-4">
                      {cert.description}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="text-[10px] font-mono text-slate-400">
                      ID: {cert.verificationId}
                    </div>
                    <button className="w-full py-2 rounded-xl bg-[#00E5FF] text-[#030510] font-space font-bold text-[10px] uppercase tracking-wider cursor-pointer">
                      View Credential Document
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Overlay */}
        {selectedCert && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <div className="w-full max-w-4xl h-[82vh] min-h-[500px] max-h-[720px] glass-panel rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden bg-gradient-to-b from-[#080d24] to-[#040716] flex flex-col text-left">
              {/* Modal Header */}
              <div className="p-6 pb-4 flex items-center justify-between border-b border-white/10">
                <div className="flex items-center space-x-3.5 pr-8">
                  <div className="w-10 h-10 rounded-xl bg-[#00E5FF]/10 border border-[#00E5FF]/20 flex items-center justify-center text-[#00E5FF] flex-shrink-0">
                    <selectedCert.icon size={20} />
                  </div>
                  <div>
                    <h3 className="font-space font-bold text-base md:text-lg text-white leading-tight">
                      {selectedCert.title}
                    </h3>
                    <span className="text-xs text-[#8B5CF6] font-inter block mt-0.5">
                      {selectedCert.issuer}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedCert(null)}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer p-1.5 rounded-lg bg-white/5 hover:bg-white/10"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Tab Navigation */}
              <div className="px-6 flex border-b border-white/10 bg-black/20">
                <button
                  onClick={() => setActiveTab("details")}
                  className={`px-4 py-3 text-xs font-semibold font-space tracking-wide border-b-2 transition-all cursor-pointer ${
                    activeTab === "details"
                      ? "border-[#00E5FF] text-[#00E5FF]"
                      : "border-transparent text-slate-400 hover:text-white"
                  }`}
                >
                  Credential Specifications
                </button>
                <button
                  onClick={() => setActiveTab("preview")}
                  className={`px-4 py-3 text-xs font-semibold font-space tracking-wide border-b-2 transition-all cursor-pointer ${
                    activeTab === "preview"
                      ? "border-[#00E5FF] text-[#00E5FF]"
                      : "border-transparent text-slate-400 hover:text-white"
                  }`}
                >
                  Document Viewer
                </button>
              </div>

              {/* Modal Body */}
              <div className="flex-1 overflow-y-auto p-6 min-h-0">
                {activeTab === "details" ? (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-4 md:border-r md:border-white/10 md:pr-6">
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-jetbrains text-slate-400 uppercase tracking-wider block">
                          Verification Status
                        </span>
                        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold font-space">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          <span>Active / Verified</span>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[10px] font-jetbrains text-slate-400 uppercase tracking-wider block">
                          Issued Year
                        </span>
                        <div className="flex items-center space-x-2 text-white font-semibold text-sm">
                          <Calendar size={14} className="text-[#00E5FF]" />
                          <span>{selectedCert.date}</span>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[10px] font-jetbrains text-slate-400 uppercase tracking-wider block">
                          Registration / ID
                        </span>
                        <div className="text-white font-mono text-xs bg-white/5 px-2.5 py-1.5 rounded-lg border border-white/5 select-all break-all">
                          {selectedCert.verificationId}
                        </div>
                      </div>
                    </div>

                    <div className="md:col-span-2 space-y-5">
                      <div>
                        <h4 className="text-[10px] font-jetbrains text-slate-400 uppercase tracking-wider mb-2">
                          Accreditation Description
                        </h4>
                        <p className="text-slate-300 text-xs md:text-sm leading-relaxed font-inter">
                          {selectedCert.description}
                        </p>
                      </div>

                      <div>
                        <h4 className="text-[10px] font-jetbrains text-slate-400 uppercase tracking-wider mb-2">
                          Formally Validated Competencies
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedCert.skillsVerified.map((sk) => (
                            <span
                              key={sk}
                              className="px-3 py-1.5 rounded-xl bg-[#00E5FF]/10 border border-[#00E5FF]/20 text-xs text-white font-medium"
                            >
                              {sk}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex flex-col">
                    <div className="flex items-center justify-between pb-3">
                      <span className="text-xs text-slate-400 font-inter">
                        Viewing official PDF certificate
                      </span>
                      <a
                        href={selectedCert.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-space font-semibold text-[#00E5FF] underline"
                      >
                        Open in New Tab &rarr;
                      </a>
                    </div>
                    <iframe
                      src={selectedCert.pdfUrl}
                      className="w-full flex-1 rounded-2xl border border-white/10 bg-black/50"
                      title={selectedCert.title}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
