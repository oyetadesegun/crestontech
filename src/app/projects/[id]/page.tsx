import { notFound } from "next/navigation";
import { prisma } from "@/src/lib/prisma";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import { MapPin, Calendar, ArrowLeft } from "lucide-react";
import Link from "next/link";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const project = await prisma.project.findUnique({
    where: { id: parseInt(resolvedParams.id) },
  });
  if (!project) return { title: "Project Not Found" };
  return { title: `${project.title} | Crestontech Engineering` };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = await prisma.project.findUnique({
    where: { id: parseInt(id) },
  });

  if (!project) notFound();

  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      
      {/* Hero Header */}
      <section className="relative h-[60vh] w-full mt-20">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60 flex items-end">
          <div className="max-w-7xl mx-auto px-4 md:px-8 pb-12 w-full text-white">
            <Link href="/projects" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 font-medium bg-black/40 hover:bg-black/60 px-4 py-2 rounded-full backdrop-blur-md transition-colors w-fit">
              <ArrowLeft className="w-4 h-4" />
              Back to Projects
            </Link>
            <span className="text-amber-500 font-medium tracking-wider uppercase text-sm mb-4 block">{project.category}</span>
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">{project.title}</h1>
            <div className="flex flex-wrap gap-4 text-sm text-gray-300">
              <span className="flex items-center gap-2"><MapPin className="w-4 h-4"/> {project.location}</span>
              <span className="flex items-center gap-2"><Calendar className="w-4 h-4"/> {project.year}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Content & Gallery */}
      <section className="py-20 flex-1">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-3 gap-16">
          
          {/* Main Article */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="text-2xl font-bold font-display mb-6">About the Project</h2>
              <div className="text-muted-foreground whitespace-pre-wrap leading-relaxed text-lg">
                {project.content || project.description}
              </div>
            </div>

            {project.images && project.images.length > 0 && (
              <div>
                <h3 className="text-2xl font-bold font-display mb-6">Project Gallery</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.images.map((img, i) => (
                    <div key={i} className="aspect-video rounded-xl overflow-hidden bg-muted">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={img} alt={`${project.title} Gallery ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          
          {/* Sidebar */}
          <div>
            <div className="bg-card p-8 rounded-2xl border border-border sticky top-32">
              <h3 className="font-display font-bold text-xl mb-6">Project Details</h3>
              <ul className="space-y-4">
                <li className="flex justify-between border-b border-border pb-4">
                  <span className="text-muted-foreground">Location</span>
                  <span className="font-medium text-right">{project.location}</span>
                </li>
                <li className="flex justify-between border-b border-border pb-4">
                  <span className="text-muted-foreground">Completion Year</span>
                  <span className="font-medium text-right">{project.year}</span>
                </li>
                <li className="flex justify-between pb-2">
                  <span className="text-muted-foreground">Category</span>
                  <span className="font-medium text-right">{project.category}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
