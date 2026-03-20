"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle2 } from "lucide-react";

export default function AboutV2() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  const stats = [
    { label: "Successful Projects", value: "150+" },
    { label: "Years of Excellence", value: "10+" },
    { label: "Engineering Experts", value: "50+" },
    { label: "Accurate Delivery", value: "100%" },
  ];

  const credentials = [
    "Registered with Corporate Affairs Commission (RC: 1796046)",
    "Adherence to international engineering standards",
    "ISO-compliant quality management processes",
    "Advanced NDT and Subsurface investigation labs",
    "Full insurance coverage on all active projects",
  ];

  return (
    <section id="v2-legacy" className="py-32 bg-[#0A0D11] relative border-t border-white/5" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Left Content - The Story */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center"
          >
            <span className="text-primary tracking-[0.3em] font-bold text-sm uppercase mb-6 block">Our Legacy</span>
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-white mb-8 leading-tight">
              Built on <br />
              <span className="italic font-light text-white/50">Unshakable</span> <br />
              Ground.
            </h2>
            
            <p className="text-white/60 text-lg md:text-xl font-light leading-relaxed mb-8">
              Crestontech Engineering Limited isn't just a construction company—we are architects of 
              stability. Based in Lagos, we deploy advanced geotechnical intelligence, NDT diagnostics, 
              and unyielding engineering principles to conquer the most demanding terrains.
            </p>

            <ul className="space-y-4 mb-10">
              {credentials.map((item, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="flex items-start gap-4 text-white/70 font-light"
                >
                  <div className="mt-1 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-3 h-3 text-primary" />
                  </div>
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right Content - The Numbers (Sticky Layout approach) */}
          <div className="relative h-full flex items-center">
            {/* Background glow for the stats */}
            <div className="absolute inset-0 bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full relative z-10">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9, y: 30 }}
                  animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                  className="p-8 md:p-10 rounded-3xl bg-white/[0.02] border border-white/5 backdrop-blur-sm flex flex-col justify-center"
                >
                  <div className="text-5xl md:text-6xl font-display font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-white/30 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm uppercase tracking-widest text-primary font-bold">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
