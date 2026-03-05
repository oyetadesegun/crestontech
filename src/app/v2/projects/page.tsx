"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Loader2, Compass } from "lucide-react";
import NavbarV2 from "@/src/components/v2/NavbarV2";
import FooterV2 from "@/src/components/v2/FooterV2";

type Project = {
  id: number;
  title: string;
  description: string;
  location: string;
  year: number;
  category: string;
  imageUrl: string;
};

export default function V2AllProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch("/api/projects");
        const data = await res.json();
        setProjects(data);
      } catch (err) {
        console.error("Failed to fetch projects", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProjects();
  }, []);

  return (
    <div className="bg-[#030303] text-white min-h-screen selection:bg-primary/30 selection:text-white flex flex-col">
      <NavbarV2 />
      
      <main className="flex-1 relative z-10 pt-32">
        {/* Background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] bg-primary/20 blur-[120px] rounded-full pointer-events-none opacity-50" />

        <div className="container mx-auto px-6 py-12 md:py-20 relative">
          <motion.div 
            className="flex flex-col items-center text-center max-w-3xl mx-auto mb-20"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-medium tracking-wide mb-6">
              <Compass className="w-4 h-4" />
              <span>Full Portfolio</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
              Our <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-blue-500">Masterpieces</span>
            </h1>
            <p className="text-lg md:text-xl text-white/60 font-light leading-relaxed">
              Dive into our extensive collection of landmark engineering and piling projects. Excellence engineered from the ground up.
            </p>
          </motion.div>

          {isLoading ? (
            <div className="flex flex-col justify-center items-center py-32 space-y-4">
              <Loader2 className="w-10 h-10 animate-spin text-primary" />
              <p className="text-white/40 tracking-widest text-sm uppercase">Loading Archives</p>
            </div>
          ) : projects.length === 0 ? (
             <div className="text-center py-32 border border-white/5 rounded-3xl bg-white/[0.02]">
               <h3 className="text-2xl font-light text-white/80 mb-2">The Canvas is Empty</h3>
               <p className="text-white/40">Projects are currently being curated for display.</p>
             </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 gap-y-16">
              {projects.map((project, i) => (
                <motion.a
                  href={`/v2/projects/${project.id}`}
                  key={project.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: i * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
                  className="group block"
                >
                  <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-white/5 border border-white/10 mb-6 group-hover:border-white/20 transition-all duration-500 shadow-2xl">
                    <img
                      src={project.imageUrl || "https://images.unsplash.com/photo-1541888086225-ee8269d9cdb8?q=80&w=600&auto=format&fit=crop"}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-[#030303] via-black/20 to-transparent opacity-90" />
                    
                    {/* Hover overlay border */}
                    <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/50 rounded-3xl transition-colors duration-500 z-20 pointer-events-none" />

                    <div className="absolute bottom-6 left-6 right-6 z-10">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="px-3 py-1 bg-white/10 backdrop-blur border border-white/10 text-white text-xs font-semibold tracking-wider uppercase rounded-full shadow-lg">
                          {project.year}
                        </span>
                        <span className="px-3 py-1 bg-primary/20 backdrop-blur border border-primary/30 text-primary text-xs font-semibold tracking-wider uppercase rounded-full shadow-lg">
                          {project.category}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors duration-300 drop-shadow-lg">
                        {project.title}
                      </h3>
                    </div>

                    <div className="absolute top-6 right-6 w-12 h-12 bg-white/10 backdrop-blur border border-white/20 rounded-full flex items-center justify-center opacity-0 -translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 z-20 shadow-xl">
                      <ArrowUpRight className="w-5 h-5 text-white" />
                    </div>
                  </div>

                  <div className="px-4">
                    <div className="flex items-center gap-2 text-sm text-white/50 mb-3">
                      <MapPin className="w-4 h-4" />
                      <span className="uppercase tracking-wider font-medium">{project.location}</span>
                    </div>
                    <p className="text-white/70 line-clamp-3 leading-relaxed font-light">
                      {project.description}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>
          )}
        </div>
      </main>

      <FooterV2 />
    </div>
  );
}
