export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 px-6 md:px-12 border-t border-white/5 bg-[#02030a] z-10 text-center">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-inter text-slate-400">
        <div className="flex items-center space-x-2">
          <span className="font-space font-bold text-white text-sm">
            Salman Mohammed M
          </span>
          <span className="text-slate-600">&bull;</span>
          <span className="text-[#00E5FF] font-jetbrains text-[11px]">
            Certified Data Analyst
          </span>
        </div>

        <div>
          Designed & Engineered with React, TypeScript & Tailwind CSS &bull; {currentYear}
        </div>

        <div className="flex items-center space-x-4 text-slate-400">
          <a
            href="https://www.linkedin.com/in/salman1111"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#00E5FF] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/salmanm-11"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#8B5CF6] transition-colors"
          >
            GitHub
          </a>
          <a
            href="mailto:salmanm.masood@gmail.com"
            className="hover:text-white transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
