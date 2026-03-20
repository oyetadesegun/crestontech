"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ArrowUpRight, Loader2, MapPin } from "lucide-react";
import Link from "next/link";

type Project = {
  id: number;
  title: string;
  description: string;
  location: string;
  year: number;
  category: string;
  imageUrl: string;
};

export default function ProjectsV2() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch("/api/projects");
        if (res.ok) {
          const data = await res.json();
          setProjects(data);
        }
      } catch (error) {
        console.error("Failed to fetch projects:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProjects();
  }, []);

  return (
    <section id="v2-work" className="py-32 bg-[#06080A] relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div 
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div>
            <span className="text-primary tracking-[0.3em] font-bold text-sm uppercase mb-6 block">Selected Work</span>
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-white leading-[1.1]">
              Monuments of <br />
              Engineering.
            </h2>
          </div>
          
          <p className="text-white/50 max-w-sm text-lg font-light">
            We don't just build structures; we forge landmarks that stand the test of time and elements.
          </p>
        </motion.div>

        {isLoading ? (
          <div className="flex justify-center items-center py-32">
            <Loader2 className="w-10 h-10 animate-spin text-primary/50" />
          </div>
        ) : projects.length === 0 ? (
          <div className="border border-white/10 rounded-3xl p-20 text-center bg-white/[0.02]">
            <p className="text-white/40 text-lg">Our portfolio is currently being updated.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
            {projects.slice(0, 3).map((project, index) => (
              <motion.a
                href={`/1/projects/${project.id}`}
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                {/* Image Container with Parallax-like scale */}
                <div className="h-full group relative overflow-hidden rounded-[2rem] bg-[#0A0C10] border border-white/5 transition-all duration-700 hover:border-primary/20 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                  {/* Image with subtle zoom and parallax effect */}
                  <div className="relative aspect-[4/5] md:aspect-[3/4] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.imageUrl || "https://images.unsplash.com/photo-1541888086225-ee8269d9cdb8?q=80&w=800&auto=format&fit=crop"}
                      alt={project.title}
                      className="w-full h-full object-cover transform scale-105 group-hover:scale-110 transition-transform duration-[2s] ease-[cubic-bezier(0.2,0,0,1)] saturate-[0.8] group-hover:saturate-100"
                    />
                    
                    {/* Multi-layered Premium Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#06080A] via-[#06080A]/40 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-700" />
                    <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#06080A] to-transparent opacity-100" />
                    
                    {/* Floating Tech/Category Badge */}
                    <div className="absolute top-6 left-6 overflow-hidden">
                      <span className="inline-block bg-white/5 backdrop-blur-xl border border-white/10 text-white/90 px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-[0.2em] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-[cubic-bezier(0.2,0,0,1)]">
                        {project.category}
                      </span>
                    </div>

                    {/* Aesthetic Year Indicator */}
                    <div className="absolute top-6 right-6">
                      <span className="text-white/20 font-display text-4xl font-black italic tracking-tighter opacity-0 group-hover:opacity-40 transition-opacity duration-1000">
                        {project.year}
                      </span>
                    </div>

                    {/* Main Content Overlay */}
                    <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col justify-end">
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 text-primary font-mono text-[10px] uppercase tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
                          <span className="w-8 h-[1px] bg-primary/50" />
                          {project.location}
                        </div>
                        
                        <h3 className="text-3xl md:text-4xl font-display font-medium text-white leading-tight">
                          {project.title.split(' ').map((word, i) => (
                            <span key={i} className="inline-block mr-2 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700" style={{ transitionDelay: `${i * 100}ms` }}>
                              {word}
                            </span>
                          ))}
                        </h3>
                        
                        <p className="text-white/50 font-light leading-relaxed line-clamp-2 text-sm max-w-[90%] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 delay-300">
                          {project.description}
                        </p>
                        
                        <div className="pt-4 flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-700 delay-500 transform translate-y-4 group-hover:translate-y-0">
                          <button className="flex items-center gap-2 text-white text-xs font-bold uppercase tracking-widest group/btn">
                            Detailed View 
                            <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover/btn:bg-primary group-hover/btn:text-[#06080A] transition-all duration-500">
                              <ArrowUpRight className="w-4 h-4" />
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
          {projects.length > 3 && (
             <motion.div 
               className="mt-32 flex justify-center"
               initial={{ opacity: 0, y: 30 }}
               animate={inView ? { opacity: 1, y: 0 } : {}}
               transition={{ duration: 0.8, delay: 0.8 }}
             >
               <Link 
                 href="/v2/projects"
                 className="inline-flex items-center gap-3 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-full text-white font-medium tracking-wide transition-all group"
               >
                 View Full Portfolio
                 <ArrowUpRight className="w-5 h-5 group-hover:text-primary group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
               </Link>
             </motion.div>
          )}
          </>
        )}
      </div>
    </section>
  );
}
