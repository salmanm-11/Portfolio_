import { useState, useEffect } from "react";
import { Download, Menu, X, BarChart2 } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Live Dashboard", href: "#dashboard" },
    { label: "Certifications", href: "#certifications" },
    { label: "Contact", href: "#contact" },
  ];

  const scrollTo = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#030510]/85 backdrop-blur-xl border-b border-white/10 shadow-2xl shadow-black/50 py-3.5"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          className="flex items-center space-x-3 group cursor-pointer"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#00E5FF]/20 to-[#8B5CF6]/30 border border-[#00E5FF]/40 flex items-center justify-center text-[#00E5FF] shadow-lg shadow-[#00E5FF]/15 group-hover:scale-105 transition-transform duration-300">
            <BarChart2 size={18} />
          </div>
          <div className="flex flex-col">
            <span className="font-space font-bold text-white text-base tracking-tight group-hover:text-[#00E5FF] transition-colors">
              Salman Mohammed M
            </span>
            <span className="text-[10px] font-jetbrains text-[#00E5FF] tracking-widest uppercase font-semibold">
              Certified Data Analyst
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-1 p-1 rounded-full bg-white/[0.03] border border-white/5 backdrop-blur-md">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              className="px-3.5 py-1.5 rounded-full text-xs font-inter font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-all duration-200 cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Right CTA */}
        <div className="hidden sm:flex items-center space-x-3">
          <a
            href="/Salman_Mohammed_M_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#00E5FF]/40 text-xs font-space font-semibold text-white transition-all duration-300 cursor-pointer"
          >
            <Download size={13} />
            <span>Resume</span>
          </a>

          <button
            onClick={() => scrollTo("#contact")}
            className="px-4 py-2 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#3B82F6] hover:from-[#00E5FF]/90 hover:to-[#3B82F6]/90 text-xs font-space font-bold text-[#030510] shadow-md shadow-[#00E5FF]/20 hover:shadow-[#00E5FF]/35 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
          >
            Hire Me
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white cursor-pointer"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#050818]/95 backdrop-blur-2xl border-b border-white/10 px-6 py-6 space-y-3">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              className="block w-full text-left py-2 px-3 rounded-lg text-sm font-inter text-slate-300 hover:text-[#00E5FF] hover:bg-white/5 transition-colors cursor-pointer"
            >
              {link.label}
            </button>
          ))}
          <div className="pt-3 border-t border-white/5 flex flex-col gap-2.5">
            <a
              href="/Salman_Mohammed_M_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-space font-semibold text-white"
            >
              <Download size={14} />
              <span>Download Resume</span>
            </a>
            <button
              onClick={() => scrollTo("#contact")}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#3B82F6] text-xs font-space font-bold text-[#030510]"
            >
              Hire Me
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
