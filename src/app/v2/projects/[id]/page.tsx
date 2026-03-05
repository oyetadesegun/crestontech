import { notFound } from "next/navigation";
import { prisma } from "@/src/lib/prisma";
import NavbarV2 from "@/src/components/v2/NavbarV2";
import FooterV2 from "@/src/components/v2/FooterV2";
import { MapPin, Calendar, ArrowLeft } from "lucide-react";
import Link from "next/link";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const project = await prisma.project.findUnique({
    where: { id: parseInt(resolvedParams.id) },
  });
  if (!project) return { title: "Project Not Found" };
  return { title: `${project.title} | Crestontech Premium` };
}

export default async function ProjectV2DetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = await prisma.project.findUnique({
    where: { id: parseInt(id) },
  });

  if (!project) notFound();

  return (
    <main className="min-h-screen bg-[#06080A] text-white flex flex-col font-sans selection:bg-primary/30">
      <NavbarV2 />
      
      {/* Premium Hero */}
      <section className="relative h-[80vh] w-full overflow-hidden mt-0">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06080A] via-[#06080A]/40 to-transparent z-10" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          src={project.imageUrl} 
          alt={project.title} 
          className="w-full h-full object-cover" 
          style={{ transform: "scale(1.05)" }}
        />
        
        <div className="absolute bottom-0 left-0 right-0 z-20 pb-20 px-6 md:px-10 max-w-7xl mx-auto w-full">
          <Link href="/v2/projects" className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors mb-6 text-sm font-medium bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-md px-4 py-2 rounded-full w-fit">
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </Link>
          <div className="flex items-center gap-3 mb-6">
            <span className="px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-xs font-bold tracking-widest uppercase">
              {project.category}
            </span>
          </div>
          <h1 className="text-5xl md:text-8xl font-display font-bold tracking-tighter mb-8 leading-[1.05]">
            {project.title}
          </h1>
          <div className="flex flex-wrap gap-8 text-white/50 text-sm font-medium tracking-wide">
            <span className="flex items-center gap-2"><MapPin className="w-5 h-5 text-primary"/> {project.location}</span>
            <span className="flex items-center gap-2"><Calendar className="w-5 h-5 text-primary"/> {project.year}</span>
          </div>
        </div>
      </section>

      {/* Content & Premium Gallery */}
      <section className="py-24 flex-1 border-t border-white/5 relative">
        {/* Background glow */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -z-10 translate-x-1/3 -translate-y-1/3 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-10">
          
          <div className="max-w-4xl mb-24">
            <h2 className="text-3xl font-display font-bold mb-8 text-white/90">Project Overview</h2>
            <div className="text-white/60 whitespace-pre-wrap leading-relaxed text-lg md:text-xl font-light">
              {project.content || project.description}
            </div>
          </div>

          {project.images && project.images.length > 0 && (
            <div className="space-y-12">
              <h3 className="text-2xl font-display font-bold tracking-tight text-white/80">Visual Gallery</h3>
              
              {/* Masonry-like Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
                {project.images.map((img, i) => (
                  <div 
                    key={i} 
                    className={`relative rounded-2xl overflow-hidden group bg-white/5 border border-white/10 ${i % 4 === 0 || i % 4 === 3 ? 'md:col-span-2 lg:col-span-2' : ''}`}
                  >
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      src={img} 
                      alt={`${project.title} Shot ${i + 1}`} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" 
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </section>

      <FooterV2 />
    </main>
  );
}
