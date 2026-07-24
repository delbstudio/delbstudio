"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, ArrowRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { fadeUp, viewportOnce } from "@/lib/motion";

const projectTypes = [
  "Branding & Design",
  "Website Development",
  "Mobile Application",
  "Custom Software",
  "Digital Strategy",
];

export function ContactFormSection() {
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
      setErrorMessage(err.message || "Failed to send message. Please try again or email us directly.");
      setStatus("idle");
    }
  };

  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading
          eyebrow="Get in touch"
          title="Tell us about your project."
          description="Send us a brief or ask a question. We typically reply within one business day."
          headingLevel="h1"
          align="center"
          className="mx-auto"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="mt-14"
        >
          <GlassCard tilt={false} className="border-white/8 hover:border-white/12 p-8 sm:p-10">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent-cyan/10 text-accent-cyan">
                    <CheckCircle2 size={36} />
                  </div>
                  <h2 className="mt-6 font-display text-2xl font-medium text-foreground">
                    Message sent successfully!
                  </h2>
                  <p className="mt-2 text-sm text-foreground-muted max-w-md">
                    Thank you for reaching out, {formData.name}. We have received your request and will get back to you soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormData({ name: "", email: "", projectType: "", message: "" });
                      setStatus("idle");
                    }}
                    className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent-cyan hover:text-white transition-colors"
                  >
                    Send another message
                    <ArrowRight size={14} />
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-xs font-medium uppercase tracking-wider text-foreground-subtle">
                        Your Name *
                      </label>
                      <input
                        required
                        type="text"
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-foreground-subtle focus:border-accent-cyan/40 focus:outline-none transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-xs font-medium uppercase tracking-wider text-foreground-subtle">
                        Your Email *
                      </label>
                      <input
                        required
                        type="email"
                        id="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-foreground-subtle focus:border-accent-cyan/40 focus:outline-none transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="project-type" className="text-xs font-medium uppercase tracking-wider text-foreground-subtle">
                      What are we building?
                    </label>
                    <select
                      id="project-type"
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-foreground-subtle focus:border-accent-cyan/40 focus:outline-none transition-all appearance-none"
                    >
                      <option value="" disabled className="bg-background text-foreground-muted">Select project type</option>
                      {projectTypes.map((type) => (
                        <option key={type} value={type} className="bg-background text-foreground">
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-xs font-medium uppercase tracking-wider text-foreground-subtle">
                      Project Details *
                    </label>
                    <textarea
                      required
                      id="message"
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-foreground-subtle focus:border-accent-cyan/40 focus:outline-none transition-all resize-none"
                      placeholder="Describe your project, goals, and any specific requirements..."
                    />
                  </div>

                  {errorMessage && (
                    <p className="text-sm text-red-400 text-right mt-2 animate-pulse">
                      {errorMessage}
                    </p>
                  )}

                  <div className="pt-4 flex justify-end">
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="group relative inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-medium tracking-wide text-background hover:bg-white transition-colors duration-300 disabled:opacity-50 button-glow"
                    >
                      {status === "submitting" ? "Sending..." : "Send Message"}
                      <Send size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
