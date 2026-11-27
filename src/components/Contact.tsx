import { useState, useEffect } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertTriangle, Loader2 } from "lucide-react";
import emailjs from "@emailjs/browser";

const LinkedinIcon = ({ size }: { size: number }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GithubIcon = ({ size }: { size: number }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSending, setIsSending] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | null }>({
    message: "",
    type: null
  });

  useEffect(() => {
    try {
      emailjs.init("ZYDfWDhUsaOEhaFWH");
    } catch (err) {
      console.error("EmailJS initialization error:", err);
    }
  }, []);

  useEffect(() => {
    if (toast.type) {
      const timer = setTimeout(() => {
        setToast({ message: "", type: null });
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [toast.type]);

  const validateEmail = (emailStr: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailStr);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending) return;

    if (!form.name.trim() || form.name.trim().length < 2) {
      setToast({ message: "Please enter your name (minimum 2 characters).", type: "error" });
      return;
    }
    if (!validateEmail(form.email)) {
      setToast({ message: "Please enter a valid email address.", type: "error" });
      return;
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      setToast({ message: "Please enter a message (minimum 10 characters).", type: "error" });
      return;
    }

    try {
      setIsSending(true);

      const templateParams = {
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim() || "Data Analyst Opportunity Inquiry",
        message: form.message.trim()
      };

      await emailjs.send(
        "service_pzpikoq",
        "template_lh1zgwg",
        templateParams,
        "ZYDfWDhUsaOEhaFWH"
      );

      setToast({
        message: "Thank you! Your message has been sent successfully. I'll get back to you shortly.",
        type: "success"
      });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      console.error("EmailJS Error:", error);
      setToast({
        message: "Failed to send message. Please feel free to email directly at salmanm.masood@gmail.com",
        type: "error"
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 px-6 md:px-12 lg:px-20 border-t border-white/5 bg-[#030510] z-10"
    >
      <div className="max-w-6xl mx-auto">
        {/* Title Heading */}
        <div className="text-center md:text-left mb-16">
          <p className="text-xs font-jetbrains text-[#00E5FF] uppercase tracking-widest font-semibold mb-2">
            07 / Contact & Collaboration
          </p>
          <h2 className="text-3xl md:text-4xl font-space font-bold text-white">
            Let&apos;s Build Something Extraordinary
          </h2>
          <div className="w-12 h-[2px] bg-[#00E5FF] mt-4 mx-auto md:mx-0" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Profile Contact Card - Left 5 Columns */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="glass-panel p-6 rounded-3xl border border-white/10 relative overflow-hidden bg-gradient-to-b from-[#080d24] to-[#040716] shadow-2xl">
              <div className="absolute top-0 right-0 w-28 h-28 bg-[#00E5FF]/10 rounded-full blur-2xl pointer-events-none" />

              <div className="flex flex-col items-center text-center">
                <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-[#00E5FF]/60 p-1 mb-4">
                  <div className="relative w-full h-full rounded-full overflow-hidden">
                    <img
                      src="/unnamed (1).jpg"
                      alt="Salman Mohammed M"
                      className="w-full h-full object-cover scale-110 object-top"
                    />
                  </div>
                </div>

                <h3 className="font-space font-bold text-lg text-white">
                  Salman Mohammed M
                </h3>
                <span className="text-xs text-[#00E5FF] font-jetbrains font-semibold">
                  Certified Data Analyst & BI Developer
                </span>
                <p className="text-xs text-slate-400 font-inter mt-2 max-w-xs leading-relaxed">
                  Transforming Raw Data into Business Intelligence & Scalable Analytical Systems.
                </p>
              </div>

              {/* Channels Grid */}
              <div className="mt-6 pt-6 border-t border-white/5 space-y-4">
                <div className="flex items-center space-x-3 text-xs md:text-sm">
                  <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center text-slate-400">
                    <MapPin size={14} />
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 uppercase tracking-wider block">Location</span>
                    <span className="text-white font-medium">Bangalore, KA &bull; Trivandrum, KL</span>
                  </div>
                </div>

                <a
                  href="mailto:salmanm.masood@gmail.com"
                  className="flex items-center space-x-3 text-xs md:text-sm hover:text-[#00E5FF] transition-all group cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center text-slate-400 group-hover:text-[#00E5FF] transition-colors">
                    <Mail size={14} />
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 uppercase tracking-wider block">Email</span>
                    <span className="text-white font-medium group-hover:text-[#00E5FF] transition-colors">
                      salmanm.masood@gmail.com
                    </span>
                  </div>
                </a>

                <div className="flex items-center space-x-3 text-xs md:text-sm">
                  <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center text-slate-400">
                    <Phone size={14} />
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 uppercase tracking-wider block">Availability</span>
                    <span className="text-white font-medium">Immediate Joiner / Freelancer</span>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-center space-x-4">
                <a
                  href="https://www.linkedin.com/in/salman1111"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-white/10 hover:border-[#00E5FF] bg-white/5 hover:bg-[#00E5FF]/10 text-slate-400 hover:text-[#00E5FF] flex items-center justify-center transition-all cursor-pointer"
                  title="LinkedIn Profile"
                >
                  <LinkedinIcon size={16} />
                </a>

                <a
                  href="https://github.com/salmanm-11"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-white/10 hover:border-[#8B5CF6] bg-white/5 hover:bg-[#8B5CF6]/10 text-slate-400 hover:text-[#8B5CF6] flex items-center justify-center transition-all cursor-pointer"
                  title="GitHub Profile"
                >
                  <GithubIcon size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* Form - Right 7 Columns */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-6 md:p-8 rounded-3xl border border-white/10 shadow-2xl relative">
              <h3 className="font-space font-bold text-lg text-white mb-6">
                Send a Direct Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="text-xs font-jetbrains text-slate-400 block mb-1.5">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Alex Morgan"
                    className="w-full bg-[#050818] border border-white/10 focus:border-[#00E5FF] rounded-xl py-3 px-4 text-xs md:text-sm text-white focus:outline-none transition-colors font-inter"
                  />
                </div>

                <div>
                  <label className="text-xs font-jetbrains text-slate-400 block mb-1.5">
                    Your Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full bg-[#050818] border border-white/10 focus:border-[#00E5FF] rounded-xl py-3 px-4 text-xs md:text-sm text-white focus:outline-none transition-colors font-inter"
                  />
                </div>

                <div>
                  <label className="text-xs font-jetbrains text-slate-400 block mb-1.5">
                    Subject (Optional)
                  </label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="e.g. Data Analyst Role / Dashboard Project"
                    className="w-full bg-[#050818] border border-white/10 focus:border-[#00E5FF] rounded-xl py-3 px-4 text-xs md:text-sm text-white focus:outline-none transition-colors font-inter"
                  />
                </div>

                <div>
                  <label className="text-xs font-jetbrains text-slate-400 block mb-1.5">
                    Your Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about the role, project, or collaboration..."
                    className="w-full bg-[#050818] border border-white/10 focus:border-[#00E5FF] rounded-xl py-3 px-4 text-xs md:text-sm text-white focus:outline-none transition-colors font-inter resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#3B82F6] text-[#030510] font-space font-bold text-center text-sm shadow-xl shadow-[#00E5FF]/20 hover:shadow-[#00E5FF]/40 transition-all transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
                >
                  {isSending ? (
                    <>
                      <Loader2 className="animate-spin" size={15} />
                      <span>Transmitting Message...</span>
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      <span>Send Direct Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Toast Notification */}
      {toast.type && (
        <div
          className={`fixed bottom-6 right-6 z-[9999] max-w-sm glass-panel p-4 rounded-2xl border shadow-2xl flex items-start space-x-3 ${
            toast.type === "success"
              ? "border-emerald-500/30 bg-[#092215]/90 text-emerald-300"
              : "border-red-500/30 bg-[#2b0c0c]/90 text-red-300"
          }`}
        >
          <div className="mt-0.5 flex-shrink-0">
            {toast.type === "success" ? (
              <CheckCircle2 size={16} className="text-emerald-400" />
            ) : (
              <AlertTriangle size={16} className="text-red-400" />
            )}
          </div>
          <div className="flex-1 text-xs font-inter font-medium leading-relaxed">
            {toast.message}
          </div>
          <button
            onClick={() => setToast({ message: "", type: null })}
            className="text-slate-400 hover:text-white text-xs ml-2 flex-shrink-0 cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}
    </section>
  );
}
