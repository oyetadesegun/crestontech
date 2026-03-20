"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Hammer, Building2, Mountain, Wrench, Ruler, FlaskConical, Search, Scan, Activity } from "lucide-react";

const services = [
  {
    icon: Hammer,
    title: "Piling Works",
    description: "Bored piling, driven piling, and micro-piling solutions for all soil conditions and structural requirements.",
  },
  {
    icon: Building2,
    title: "Building Construction",
    description: "Full-scale commercial and residential construction from foundation to finishing, delivered on time and budget.",
  },
  {
    icon: Mountain,
    title: "Geotechnical Engineering",
    description: "Soil investigation, site analysis, and geotechnical consulting to ensure safe and stable foundations.",
  },
  {
    icon: Wrench,
    title: "Structural Reinforcement",
    description: "Strengthening existing structures with modern engineering methods and high-grade materials.",
  },
  {
    icon: Ruler,
    title: "Civil Engineering",
    description: "Road construction, drainage systems, and infrastructure development for public and private sectors.",
  },
  {
    icon: FlaskConical,
    title: "Material Testing",
    description: "Comprehensive laboratory and on-site testing of construction materials for quality assurance.",
  },
  {
    icon: Search,
    title: "Sub-Soil Investigation",
    description: "In-depth subsurface exploration and analysis to determine soil engineering properties and groundwater conditions.",
  },
  {
    icon: Scan,
    title: "Non-Destructive Test",
    description: "Advanced diagnostic methods to evaluate structural integrity without compromising the material or structure.",
  },
  {
    icon: Activity,
    title: "Pile Load Test",
    description: "Precise field testing to verify the actual load-carrying capacity and performance of deep foundations.",
  },
];

const Services = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="section-padding relative" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-primary" />
            <span className="text-primary text-sm font-semibold tracking-[0.2em] uppercase">
              What We Do
            </span>
            <div className="h-px w-12 bg-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Our <span className="text-gradient">Services</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Comprehensive engineering solutions from ground level up, backed by proven expertise and cutting-edge technology.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card rounded-xl p-8 group hover:border-primary/30 transition-all duration-500 hover:glow-amber"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-display font-bold mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
