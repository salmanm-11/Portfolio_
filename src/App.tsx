import Navbar from "./components/Navbar";
import LivingBackground from "./components/LivingBackground";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Dashboard from "./components/Dashboard";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#030510] text-slate-100 selection:bg-[#00E5FF]/20 selection:text-[#00E5FF] overflow-x-hidden">
      {/* Living Interactive Ambient Canvas */}
      <LivingBackground />

      {/* Navigation Header */}
      <Navbar />

      {/* Main Portfolio Sections */}
      <main className="relative z-10 flex flex-col">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Dashboard />
        <Certifications />
        <Contact />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
