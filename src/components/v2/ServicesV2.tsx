"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Hammer, Building2, Mountain, Wrench, Ruler, FlaskConical, Search, Scan, Activity } from "lucide-react";

const services = [
  {
    icon: Hammer,
    title: "Deep Foundation Piling",
    description: "Advanced bored piling and micro-piling engineered to secure monumental structures across volatile terrains.",
    image: "https://images.unsplash.com/photo-1590644365607-1c5a519a7a37?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: Building2,
    title: "Master Construction",
    description: "From conceptual geometry to physical reality, building commercial megastructures and elite residential complexes.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: Mountain,
    title: "Geotechnical Intelligence",
    description: "Subsurface analysis and comprehensive soil matrix engineering ensuring absolute structural viability.",
    image: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: Wrench,
    title: "Structural Augmentation",
    description: "Retrofitting and reinforcing legacy architecture with next-generation carbon-fiber and high-tensile materials.",
    image: "https://images.unsplash.com/photo-1517089535818-47240abc4111?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: Ruler,
    title: "Civil Infrastructure",
    description: "Designing arterial road networks, advanced drainage matrices, and critical public utility systems.",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: FlaskConical,
    title: "Material Science Labs",
    description: "Rigorous stress-testing and molecular analysis of construction materials guaranteeing zero failure tolerance.",
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: Search,
    title: "Subsurface Investigation",
    description: "Multi-parameter sub-soil profiling and geotechnical mapping to decode complex subterranean landscapes.",
    image: "https://images.unsplash.com/photo-1531973576160-7125cd663d86?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: Scan,
    title: "NDT Diagnostics",
    description: "Non-destructive evaluation and forensic structural analysis utilizing next-gen ultrasonic and radiographic imaging.",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: Activity,
    title: "Pile Integrity & Load",
    description: "Advanced static and dynamic load testing protocols ensuring ultimate foundation load-bearing reliability.",
    image: "https://images.unsplash.com/photo-1541888086225-ee8269d9cdb8?q=80&w=800&auto=format&fit=crop"
  },
];

export default function ServicesV2() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="v2-expertise" className="relative py-32 bg-[#06080A]" ref={ref}>
      {/* Abstract Background Elements */}
      <div className="absolute top-1/4 -left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-1/4 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        <motion.div 
          className="flex flex-col items-center text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-primary tracking-[0.3em] font-bold text-sm uppercase mb-6">Our Expertise</span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-tight">
            Precision. <br />
            <span className="text-white/40">Power.</span> Permanence.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="group relative p-8 md:p-10 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors duration-500 overflow-hidden"
            >
              {/* Dynamic hover gradient spotlight */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              
              <div className="relative z-10 mb-8 overflow-hidden rounded-2xl aspect-video border border-white/5 group-hover:border-primary/30 transition-colors duration-500">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover brightness-[0.6] group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06080A] via-transparent to-transparent opacity-60" />
                
                <div className="absolute bottom-4 left-4 w-12 h-12 rounded-xl bg-[#06080A]/80 backdrop-blur-md border border-white/10 flex items-center justify-center shadow-inner group-hover:border-primary/50 transition-colors duration-500">
                  <service.icon className="w-5 h-5 text-primary" />
                </div>
              </div>
              
              <div className="relative z-10">
                <h3 className="text-2xl font-display font-semibold text-white mb-4 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-white/50 leading-relaxed font-light text-lg">
                  {service.description}
                </p>
              </div>

              {/* Decorative corner lines */}
              <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none">
                <div className="absolute top-0 right-0 w-8 h-[1px] bg-white/10 group-hover:w-16 group-hover:bg-primary/50 transition-all duration-500" />
                <div className="absolute top-0 right-0 w-[1px] h-8 bg-white/10 group-hover:h-16 group-hover:bg-primary/50 transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
