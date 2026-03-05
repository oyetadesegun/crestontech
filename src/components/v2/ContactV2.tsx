"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";

export default function ContactV2() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  const [formData, setFormData] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="v2-connect" className="py-32 bg-[#06080A] relative border-t border-white/5 overflow-hidden" ref={ref}>
      {/* Abstract structural lines */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary tracking-[0.3em] font-bold text-sm uppercase mb-6 block">Initiate Contract</span>
            <h2 className="text-5xl md:text-7xl font-display font-black text-white leading-[1.1] mb-8">
              Let's Build <br /> Something <br /> <span className="text-white/30 italic">Monumental.</span>
            </h2>
            
            <div className="mt-16 space-y-8">
              <div>
                <p className="text-white/40 text-sm uppercase tracking-widest font-bold mb-2">Direct Line</p>
                <a href="tel:08031186324" className="text-2xl text-white hover:text-primary transition-colors">08031186324</a>
              </div>
              <div>
                <p className="text-white/40 text-sm uppercase tracking-widest font-bold mb-2">Digital Comms</p>
                <a href="mailto:projects@crestontechengineering.com" className="text-xl md:text-2xl text-white hover:text-primary transition-colors">
                  projects@crestontechengineering.com
                </a>
              </div>
              <div>
                <p className="text-white/40 text-sm uppercase tracking-widest font-bold mb-2">Headquarters</p>
                <p className="text-xl text-white">2nd Gate, Mopol Zone, Oke-Ira, Sangotedo, Lagos.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white/[0.02] border border-white/5 p-8 md:p-12 rounded-3xl backdrop-blur-md"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="group relative">
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-transparent border-0 border-b border-white/20 px-0 py-3 text-white placeholder:text-transparent focus:outline-none focus:ring-0 peer"
                    placeholder="Name"
                  />
                  <label className="absolute left-0 top-3 text-white/40 transition-all duration-300 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-primary peer-valid:-top-4 peer-valid:text-xs peer-valid:text-white/40 pointer-events-none">
                    Legal Name
                  </label>
                  <div className="absolute bottom-0 left-0 h-px w-0 bg-primary transition-all duration-500 group-focus-within:w-full" />
                </div>
                <div className="group relative">
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-transparent border-0 border-b border-white/20 px-0 py-3 text-white placeholder:text-transparent focus:outline-none focus:ring-0 peer"
                    placeholder="Phone"
                  />
                  <label className="absolute left-0 top-3 text-white/40 transition-all duration-300 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-primary peer-valid:-top-4 peer-valid:text-xs peer-valid:text-white/40 pointer-events-none">
                    Contact Number
                  </label>
                  <div className="absolute bottom-0 left-0 h-px w-0 bg-primary transition-all duration-500 group-focus-within:w-full" />
                </div>
              </div>

              <div className="group relative">
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-transparent border-0 border-b border-white/20 px-0 py-3 text-white placeholder:text-transparent focus:outline-none focus:ring-0 peer"
                  placeholder="Email"
                />
                <label className="absolute left-0 top-3 text-white/40 transition-all duration-300 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-primary peer-valid:-top-4 peer-valid:text-xs peer-valid:text-white/40 pointer-events-none">
                  Corporate Email
                </label>
                <div className="absolute bottom-0 left-0 h-px w-0 bg-primary transition-all duration-500 group-focus-within:w-full" />
              </div>

              <div className="group relative">
                <input
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full bg-transparent border-0 border-b border-white/20 px-0 py-3 text-white placeholder:text-transparent focus:outline-none focus:ring-0 peer"
                  placeholder="Subject"
                />
                <label className="absolute left-0 top-3 text-white/40 transition-all duration-300 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-primary peer-valid:-top-4 peer-valid:text-xs peer-valid:text-white/40 pointer-events-none">
                  Project Classification
                </label>
                <div className="absolute bottom-0 left-0 h-px w-0 bg-primary transition-all duration-500 group-focus-within:w-full" />
              </div>

              <div className="group relative">
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-transparent border-0 border-b border-white/20 px-0 py-3 text-white placeholder:text-transparent focus:outline-none focus:ring-0 peer resize-none"
                  placeholder="Message"
                />
                <label className="absolute left-0 top-3 text-white/40 transition-all duration-300 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-primary peer-valid:-top-4 peer-valid:text-xs peer-valid:text-white/40 pointer-events-none">
                  Engineering Scope / Details
                </label>
                <div className="absolute bottom-0 left-0 h-px w-0 bg-primary transition-all duration-500 group-focus-within:w-full" />
              </div>

              {submitStatus === "success" && (
                <div className="text-primary text-sm font-medium">Transmission successful. We will respond promptly.</div>
              )}
              {submitStatus === "error" && (
                <div className="text-red-500 text-sm font-medium">Transmission failed. Please try again or use direct lines.</div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="group relative w-full overflow-hidden rounded-full bg-white text-[#06080A] font-bold text-lg py-5 mt-4 transition-transform hover:scale-[1.02] disabled:opacity-70 disabled:hover:scale-100"
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "Dispatch Message"}
                  {!isSubmitting && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-amber-200 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </button>
            </form>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
