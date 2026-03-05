"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import Image from "next/image";
import heroImg from "@/src/assets/hero-construction.jpg"; // Re-using but styling much darker

export default function HeroV2() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 500], [0.6, 0]);

  return (
    <section id="v2-home" className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-[#06080A]">
      {/* Parallax Background */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 w-full h-[120%] -top-[10%] z-0 pointer-events-none">
        <Image 
          src={heroImg} 
          alt="Engineering background" 
          fill
          priority
          className="object-cover object-center brightness-[0.3] contrast-[1.2]" 
        />
        {/* Deep vignette gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#06080A] via-transparent to-[#06080A]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06080A] via-transparent to-[#06080A] opacity-80" />
      </motion.div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_30%,transparent_100%)] pointer-events-none" />

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 flex flex-col justify-center pt-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-3 mb-8 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md w-fit"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-white/70 tracking-widest uppercase text-xs font-bold leading-none translate-y-px">
            Defining Structural Integrity
          </span>
        </motion.div>

        <motion.h1 
          className="text-6xl md:text-8xl lg:text-[7.5rem] font-display font-black leading-[0.9] tracking-tight text-white mb-8"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } }
          }}
        >
          <motion.span 
            className="block"
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } }}
          >
            Engineering
          </motion.span>
          <motion.span 
            className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-primary to-primary"
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } }}
          >
            The Future
          </motion.span>
          <motion.span 
            className="block text-white/40"
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } }}
          >
            Of Construction
          </motion.span>
        </motion.h1>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col md:flex-row items-start md:items-end justify-between gap-10 mt-8"
        >
          <p className="max-w-xl text-lg md:text-xl text-white/60 font-light leading-relaxed">
            Avant-garde piling, geotechnical intelligence, and master-crafted building construction 
            engineering solutions delivered across West Africa.
          </p>
          
          <a href="#v2-work" className="group relative flex items-center justify-center w-32 h-32 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors shrink-0 overflow-hidden">
            <span className="absolute inset-0 bg-primary/20 scale-0 group-hover:scale-100 rounded-full transition-transform duration-500 ease-out origin-center" />
            <div className="relative z-10 flex flex-col items-center gap-2 text-white">
              <span className="text-xs uppercase tracking-widest font-bold">Explore</span>
              <ArrowDownRight className="w-6 h-6 group-hover:rotate-45 group-hover:text-primary transition-all duration-300" />
            </div>
            
            {/* Spinning text border effect (SVG) */}
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full animate-[spin_10s_linear_infinite] opacity-50">
              <path id="circlePath" d="M 50, 50 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0" fill="none" />
              <text fontSize="8" className="fill-current uppercase tracking-[0.2em]">
                <textPath href="#circlePath" startOffset="0%">
                 • Scroll to discover • Scroll to discover 
                </textPath>
              </text>
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
