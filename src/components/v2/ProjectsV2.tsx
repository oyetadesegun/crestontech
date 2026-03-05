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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
            {projects.slice(0, 4).map((project, index) => (
              <motion.a
                href={`/1/projects/${project.id}`}
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`group relative block ${index % 2 !== 0 ? 'md:mt-24' : ''}`}
              >
                {/* Image Container with Parallax-like scale */}
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-white/5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.imageUrl || "https://images.unsplash.com/photo-1541888086225-ee8269d9cdb8?q=80&w=800&auto=format&fit=crop"}
                    alt={project.title}
                    className="w-full h-full object-cover transform scale-[1.03] group-hover:scale-110 transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] saturate-50 group-hover:saturate-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06080A]/80 via-[#06080A]/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-700" />
                  
                  {/* Hover Overlay Details */}
                  <div className="absolute inset-x-6 top-6 flex justify-between items-start opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-4 group-hover:translate-y-0">
                    <span className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
                      {project.category}
                    </span>
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-[#06080A] transform -rotate-45 group-hover:rotate-0 transition-transform duration-500">
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Text Content Below */}
                <div className="mt-8 space-y-4">
                  <div className="flex justify-between items-baseline border-b border-white/10 pb-6">
                    <h3 className="text-3xl font-display font-medium text-white group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-white/40 font-mono text-sm">{project.year}</span>
                  </div>
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-2 text-white/50 text-sm">
                      <MapPin className="w-4 h-4" /> {project.location}
                    </div>
                    <p className="text-white/40 font-light leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
          {projects.length > 4 && (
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
