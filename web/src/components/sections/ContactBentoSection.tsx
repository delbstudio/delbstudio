"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import { viewportOnce } from "@/lib/motion";

const customEasing = [0.32, 0.72, 0, 1];

const projectTypes = [
  "Branding & Design",
  "Website Development",
  "Mobile Application",
  "Custom Software",
  "Digital Strategy",
];

const steps = [
  {
    index: "01",
    title: "Send a brief",
    description: "A few lines about what you're building.",
  },
  {
    index: "02",
    title: "We reply quickly",
    description: "Usually within a single business day.",
  },
  {
    index: "03",
    title: "Scoping call",
    description: "20 minutes to understand the details.",
  },
  {
    index: "04",
    title: "Proposal",
    description: "Clear scope and pricing in plain English.",
  },
];

export function ContactBentoSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
      } else {
        const data = await res.json();
        throw new Error(data.error || "Failed to submit request.");
      }
    } catch (err: any) {
      console.error("Submission error:", err);
      setErrorMessage(err.message || "Failed to send message.");
      setStatus("idle");
    }
  };

  return (
    <section className="relative w-full bg-background pt-32 pb-48 overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-0 right-0 w-[1000px] h-[800px] bg-accent-cyan/10 rounded-full blur-[150px] pointer-events-none mix-blend-screen opacity-50" />

      <div className="mx-auto max-w-[1600px] px-6">
        <div className="flex flex-col xl:flex-row gap-12 xl:gap-24">
          
          {/* LEFT COLUMN: The Hub (Sticky) */}
          <div className="xl:w-[45%] flex flex-col xl:sticky xl:top-32 xl:self-start">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-foreground-subtle shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] backdrop-blur-md mb-8 w-fit">
              Initiate Sequence
            </span>
            
            <h1 className="font-display text-6xl sm:text-8xl lg:text-9xl font-medium tracking-tighter text-white leading-[0.9] mb-12">
              LET'S <br />
              <span className="text-gradient-cyan">BUILD.</span>
            </h1>

            <div className="flex flex-col gap-6 font-mono text-sm uppercase tracking-widest text-foreground-muted mb-16">
              <div className="flex items-center gap-4 group cursor-pointer hover:text-white transition-colors">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 group-hover:bg-white/10 transition-colors">
                  <Mail size={16} />
                </span>
                <span>hello@delbstudio.com</span>
              </div>
              <div className="flex items-center gap-4 group cursor-pointer hover:text-white transition-colors">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 group-hover:bg-white/10 transition-colors">
                  <Phone size={16} />
                </span>
                <span>+1 (555) 000-0000</span>
              </div>
              <div className="flex items-center gap-4 group cursor-pointer hover:text-white transition-colors">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 group-hover:bg-white/10 transition-colors">
                  <MapPin size={16} />
                </span>
                <span>Global / Remote</span>
              </div>
            </div>

            {/* Rotating Mechanical Element */}
            <div className="hidden xl:flex items-center justify-center w-32 h-32 border border-white/10 rounded-full bg-white/5 opacity-50 relative overflow-hidden">
              <svg width="60" height="60" viewBox="0 0 100 100" className="animate-[spin_12s_linear_infinite]">
                <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="1" />
                <path d="M50 5 L50 95 M5 50 L95 50" stroke="currentColor" strokeWidth="1" />
              </svg>
            </div>
          </div>

          {/* RIGHT COLUMN: The Bento Grid (Form + Expectations) */}
          <div className="xl:w-[55%] flex flex-col gap-6">
            
            {/* The Form Card */}
            <div className="rounded-[2.5rem] bg-white/[0.03] p-1.5 ring-1 ring-white/10">
              <div className="relative overflow-hidden rounded-[calc(2.5rem-0.375rem)] bg-black/60 p-8 sm:p-16 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] backdrop-blur-3xl">
                {/* Noise */}
                <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.04] pointer-events-none mix-blend-overlay" />
                
                <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-white mb-10 relative z-10">
                  Project Details
                </h2>

                <AnimatePresence mode="wait">
                  {status === "success" ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center py-20 text-center relative z-10"
                    >
                      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent-cyan/10 text-accent-cyan shadow-[0_0_40px_rgba(34,211,238,0.2)]">
                        <CheckCircle2 size={40} />
                      </div>
                      <h2 className="mt-8 font-display text-3xl font-medium text-white tracking-tight">
                        Transmission Successful.
                      </h2>
                      <p className="mt-4 text-lg text-foreground-muted max-w-md leading-relaxed">
                        Thank you, {formData.name}. We have received your brief and will be in touch shortly.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setFormData({ name: "", email: "", projectType: "", message: "" });
                          setStatus("idle");
                        }}
                        className="mt-10 font-mono text-xs uppercase tracking-widest text-white border-b border-white/30 pb-1 hover:border-white transition-colors"
                      >
                        Send Another
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={handleSubmit}
                      className="space-y-12 relative z-10"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      {/* Name & Email inputs - Minimalist Ledger Style */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 sm:gap-8">
                        <div className="relative">
                          <input
                            required
                            type="text"
                            id="name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="peer w-full bg-transparent border-b border-white/20 px-0 py-4 text-xl text-white placeholder-transparent focus:border-white focus:outline-none transition-colors"
                            placeholder="John Doe"
                          />
                          <label htmlFor="name" className="absolute left-0 top-0 -translate-y-4 text-xs font-mono uppercase tracking-widest text-foreground-muted transition-all peer-placeholder-shown:translate-y-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-white/40 peer-focus:-translate-y-4 peer-focus:text-xs peer-focus:text-white">
                            Your Name
                          </label>
                        </div>
                        
                        <div className="relative">
                          <input
                            required
                            type="email"
                            id="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="peer w-full bg-transparent border-b border-white/20 px-0 py-4 text-xl text-white placeholder-transparent focus:border-white focus:outline-none transition-colors"
                            placeholder="john@example.com"
                          />
                          <label htmlFor="email" className="absolute left-0 top-0 -translate-y-4 text-xs font-mono uppercase tracking-widest text-foreground-muted transition-all peer-placeholder-shown:translate-y-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-white/40 peer-focus:-translate-y-4 peer-focus:text-xs peer-focus:text-white">
                            Your Email
                          </label>
                        </div>
                      </div>

                      {/* Project Type */}
                      <div className="relative">
                        <select
                          id="project-type"
                          value={formData.projectType}
                          onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                          className="w-full bg-transparent border-b border-white/20 px-0 py-4 text-xl text-white focus:border-white focus:outline-none transition-colors appearance-none cursor-pointer"
                        >
                          <option value="" disabled className="bg-background text-foreground-muted">Select Project Type</option>
                          {projectTypes.map((type) => (
                            <option key={type} value={type} className="bg-background text-white">
                              {type}
                            </option>
                          ))}
                        </select>
                        <label htmlFor="project-type" className="absolute left-0 top-0 -translate-y-4 text-xs font-mono uppercase tracking-widest text-foreground-muted">
                          Objective
                        </label>
                      </div>

                      {/* Message */}
                      <div className="relative">
                        <textarea
                          required
                          id="message"
                          rows={4}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="peer w-full bg-transparent border-b border-white/20 px-0 py-4 text-xl text-white placeholder-transparent focus:border-white focus:outline-none transition-colors resize-none"
                          placeholder="Project details..."
                        />
                        <label htmlFor="message" className="absolute left-0 top-0 -translate-y-4 text-xs font-mono uppercase tracking-widest text-foreground-muted transition-all peer-placeholder-shown:translate-y-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-white/40 peer-focus:-translate-y-4 peer-focus:text-xs peer-focus:text-white">
                          Project Brief
                        </label>
                      </div>

                      {errorMessage && (
                        <p className="text-sm text-red-400 mt-2">
                          {errorMessage}
                        </p>
                      )}

                      <div className="pt-8">
                        <button
                          type="submit"
                          disabled={status === "submitting"}
                          className="group relative inline-flex w-full items-center justify-between rounded-full bg-white px-8 py-6 text-xl font-medium tracking-wide text-black hover:bg-white/90 transition-all disabled:opacity-50"
                        >
                          {status === "submitting" ? "Transmitting..." : "Submit Brief"}
                          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-black/10 transition-transform group-hover:translate-x-2">
                            <ArrowRight size={20} />
                          </span>
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* The Expectations Grid (2x2) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {steps.map((step, i) => (
                <div key={step.index} className="rounded-[2rem] bg-white/[0.03] p-1 ring-1 ring-white/10">
                  <div className="flex h-full flex-col rounded-[calc(2rem-0.25rem)] bg-black/40 p-8 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] backdrop-blur-xl">
                    <span className="font-mono text-xs text-white/30 mb-6 inline-block">
                      PHASE // {step.index}
                    </span>
                    <h3 className="font-display text-xl font-medium tracking-tight text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-foreground-muted">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
