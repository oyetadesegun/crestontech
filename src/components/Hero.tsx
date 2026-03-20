"use client";
import { motion } from "framer-motion";
import { ArrowDown, Shield, HardHat } from "lucide-react";
import heroImg from "@/src/assets/hero-construction.jpg";
import Image from "next/image";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image src={heroImg} alt="Construction site" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-r from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-background/20" />
      </div>

      {/* Water drip effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-[2px] bg-linear-to-b from-primary/40 to-transparent animate-drip"
            style={{
              left: `${15 + i * 15}%`,
              height: "40px",
              animationDelay: `${i * 0.7}s`,
              animationDuration: `${3 + i * 0.5}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-12 bg-primary" />
            <span className="text-primary text-sm font-semibold tracking-[0.2em] uppercase">
              Crestontech Engineering Limited
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-900 leading-[0.95] mb-6">
            Building{" "}
            <span className="text-gradient">Foundations</span>
            <br />
            That Last
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-10 leading-relaxed">
            Specialists in piling, sub-soil investigation, non-destructive testing, 
            and building construction. Delivering structural excellence across Lagos and beyond.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold text-lg hover:bg-amber-glow transition-all duration-300 glow-amber"
            >
              <HardHat className="w-5 h-5" />
              View Our Projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 border border-border text-foreground px-8 py-4 rounded-lg font-semibold text-lg hover:bg-secondary transition-all duration-300"
            >
              <Shield className="w-5 h-5" />
              Get a Quote
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-lg">
            {[
              { value: "150+", label: "Projects" },
              { value: "10+", label: "Years Exp." },
              { value: "100%", label: "Client Trust" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.15 }}
              >
                <div className="text-3xl md:text-4xl font-display font-bold text-primary">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground"
      >
        <ArrowDown className="w-6 h-6" />
      </motion.div>
    </section>
  );
};

export default Hero;
