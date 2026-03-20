"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Users, Clock, Target, CheckCircle2 } from "lucide-react";
import logo from "@/src/assets/logo.png";
import Image from "next/image";

const credentials = [
  "Registered with Corporate Affairs Commission (RC: 1796046)",
  "Experienced team of licensed civil & structural engineers",
  "Adherence to international engineering standards",
  "ISO-compliant quality management processes",
  "Advanced NDT and sub-soil investigation capabilities",
  "Full insurance coverage on all active projects",
];

const About = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding relative" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left - Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="glass-card rounded-2xl p-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />
              <Image src={logo} alt="CEL Logo" className="w-48 mx-auto mb-8" />

              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Award, label: "Licensed & Certified", value: "RC: 1796046" },
                  { icon: Users, label: "Expert Engineers", value: "50+ Staff" },
                  { icon: Clock, label: "On-Time Delivery", value: "98% Rate" },
                  { icon: Target, label: "Project Accuracy", value: "Zero Defects" },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="bg-secondary/50 rounded-xl p-4 text-center"
                  >
                    <item.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                    <div className="text-sm font-bold">{item.value}</div>
                    <div className="text-xs text-muted-foreground">{item.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-primary" />
              <span className="text-primary text-sm font-semibold tracking-[0.2em] uppercase">
                About Us
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Engineering <span className="text-gradient">Excellence</span> Since Day One
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Crestontech Engineering Limited is a leading construction engineering firm 
              based in Lagos, Nigeria, specializing in piling works, sub-soil investigation, 
              NDT, and geotechnical engineering. We combine proven methodologies with modern 
              technology to deliver robust infrastructure solutions.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              From deep foundations on challenging terrains to large-scale commercial 
              developments, our multidisciplinary team ensures every project meets the 
              highest safety and quality benchmarks.
            </p>

            <div className="space-y-3">
              {credentials.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <span className="text-secondary-foreground">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
