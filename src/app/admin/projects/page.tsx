"use client";

import { useState, useEffect, useRef } from "react";
import { Plus, Pencil, Trash2, X, Loader2, ImagePlus } from "lucide-react";

type Project = {
  id: number;
  title: string;
  description: string;
  location: string;
  year: number;
  category: string;
  imageUrl: string;
  images: string[];
  content: string | null;
};

const publicKey = process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY;

export default function AdminProjectsPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    year: new Date().getFullYear().toString(),
    category: "",
    imageUrl: "",
    images: [] as string[],
    content: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");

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

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleOpenModal = (project?: Project) => {
    if (project) {
      setEditingProject(project);
      setFormData({
        title: project.title,
        description: project.description,
        location: project.location,
        year: project.year.toString(),
        category: project.category,
        imageUrl: project.imageUrl,
        images: project.images || [],
        content: project.content || "",
      });
    } else {
      setEditingProject(null);
      setFormData({
        title: "",
        description: "",
        location: "",
        year: new Date().getFullYear().toString(),
        category: "",
        imageUrl: "",
        images: [],
        content: "",
      });
    }
    setError("");
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProject(null);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await uploadFile(file);
  };

  const uploadFile = async (file: File) => {
    setIsUploadingImage(true);
    setError("");

    try {
      // Get auth params from backend
      const authResponse = await fetch("/api/imagekit/auth");
      if (!authResponse.ok) {
        throw new Error("Failed to get upload authorization");
      }
      const { signature, token, expire } = await authResponse.json();

      // Build FormData for ImageKit upload
      const formData = new FormData();
      formData.append("file", file);
      formData.append("fileName", `project-${Date.now()}-${file.name}`);
      formData.append("publicKey", publicKey || "");
      formData.append("signature", signature);
      formData.append("expire", expire.toString());
      formData.append("token", token);
      formData.append("folder", "/projects");

      // Direct upload to ImageKit API
      const response = await fetch("https://upload.imagekit.io/api/v1/files/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Upload failed");
      }

      const data = await response.json();
      
      setFormData((prev) => {
        const newImages = [...prev.images, data.url];
        return {
          ...prev,
          images: newImages,
          imageUrl: newImages[0],
        };
      });
    } catch (err: any) {
      setError("Failed to upload image: " + (err.message || "Unknown error"));
      console.error("Image upload error:", err);
    } finally {
      setIsUploadingImage(false);
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    
    if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) {
      setError("Please drop a valid image or video file.");
      return;
    }
    
    await uploadFile(file);
  };

  const removeImage = (indexToRemove: number) => {
    setFormData((prev) => {
      const newImages = prev.images.filter((_, i) => i !== indexToRemove);
      return {
        ...prev,
        images: newImages,
        // Update cover to first image, or empty if no images left
        imageUrl: newImages.length > 0 ? newImages[0] : "",
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const url = "/api/projects";
      const method = editingProject ? "PUT" : "POST";
      const body = editingProject ? { ...formData, id: editingProject.id } : formData;

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) throw new Error("Failed to save project");

      await fetchProjects();
      handleCloseModal();
    } catch (err) {
      setError("An error occurred while saving.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    
    try {
      const res = await fetch(`/api/projects?id=${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete project");
      await fetchProjects();
    } catch (err) {
      alert("Error deleting project.");
    }
  };

  if (isLoading) {
    return <div className="flex items-center justify-center h-64"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold">Projects Management</h1>
          <p className="text-muted-foreground mt-1">Add, edit, or remove your portfolio projects with galleries.</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Project
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-12 bg-secondary/30 rounded-xl border border-border outline-dashed outline-1 outline-border outline-offset-[-12px]">
          <h3 className="text-xl font-medium">No projects found</h3>
          <p className="text-muted-foreground mt-2 mb-6">Start building your portfolio by adding a new project.</p>
          <button
            onClick={() => handleOpenModal()}
            className="inline-flex items-center gap-2 bg-secondary text-foreground px-4 py-2 border border-border rounded-lg font-medium hover:bg-secondary/80 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Create First Project
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="bg-card/50 border border-border rounded-xl overflow-hidden group flex flex-col">
              <div className="aspect-video bg-muted relative overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={project.imageUrl || "https://images.unsplash.com/photo-1541888086225-ee8269d9cdb8?q=80&w=600&auto=format&fit=crop"} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded">
                  {project.images.length} {project.images.length === 1 ? 'Image' : 'Images'}
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-display font-bold text-lg">{project.title}</h3>
                  <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">{project.year}</span>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-1">{project.description}</p>
                
                <div className="flex gap-2 mt-auto pt-4 border-t border-border/50">
                  <button
                    onClick={() => handleOpenModal(project)}
                    className="flex-1 flex items-center justify-center gap-2 bg-secondary hover:bg-secondary/80 text-foreground py-2 rounded-lg text-sm transition-colors border border-border"
                  >
                    <Pencil className="w-4 h-4" /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(project.id)}
                    className="flex items-center justify-center px-4 bg-destructive/10 hover:bg-destructive/20 text-destructive rounded-lg transition-colors border border-destructive/20"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Project Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
          <div className="bg-card border border-border rounded-xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-xl font-bold font-display">{editingProject ? "Edit Project" : "Add New Project"}</h2>
              <button onClick={handleCloseModal} className="text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="overflow-y-auto p-6 flex-1">
              <form id="project-form" onSubmit={handleSubmit} className="space-y-6">
                {error && <div className="p-3 bg-destructive/10 border border-destructive/20 text-destructive rounded-md text-sm">{error}</div>}
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left Column - Standard Info */}
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Project Title</label>
                      <input name="title" value={formData.title} onChange={handleChange} required className="w-full bg-background/50 border border-border rounded-lg px-3 py-2" />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Location</label>
                        <input name="location" value={formData.location} onChange={handleChange} required className="w-full bg-background/50 border border-border rounded-lg px-3 py-2" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Year</label>
                        <input name="year" type="number" value={formData.year} onChange={handleChange} required className="w-full bg-background/50 border border-border rounded-lg px-3 py-2" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Category</label>
                      <input name="category" value={formData.category} onChange={handleChange} required placeholder="e.g. Commercial, Residential, Piling" className="w-full bg-background/50 border border-border rounded-lg px-3 py-2" />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Short Description</label>
                      <textarea name="description" value={formData.description} onChange={handleChange} required rows={2} className="w-full bg-background/50 border border-border rounded-lg px-3 py-2 resize-none text-sm" />
                    </div>
                  </div>

                  {/* Right Column - Images & Rich Text */}
                  <div className="space-y-4">
                    <div className="space-y-2 border border-border border-dashed rounded-lg p-4 bg-secondary/10">
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-sm font-medium">Project Gallery</label>
                        <span className="text-xs text-muted-foreground">{formData.images.length} images uploaded</span>
                      </div>
                      
                      <div className="grid grid-cols-4 gap-2 mb-3">
                        {formData.images.map((img, i) => (
                          <div key={i} className="relative aspect-square rounded-md overflow-hidden group border border-border">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={img} alt="" className="w-full h-full object-cover" />
                            <button 
                              type="button" 
                              onClick={() => removeImage(i)}
                              className="absolute top-1 right-1 bg-red-500/80 text-white p-1 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                        
                        {/* File Uploader */}
                        <div 
                          className={`relative aspect-square flex items-center justify-center border-2 border-dashed rounded-md hover:bg-secondary cursor-pointer transition-colors overflow-hidden ${
                            isDragging ? 'border-primary bg-primary/10' : 'border-border bg-background'
                          }`}
                          onClick={() => fileInputRef.current?.click()}
                          onDragOver={handleDragOver}
                          onDragLeave={handleDragLeave}
                          onDrop={handleDrop}
                        >
                          {isUploadingImage ? (
                            <div className="flex flex-col items-center gap-2">
                              <Loader2 className="w-5 h-5 animate-spin text-primary" />
                              <span className="text-xs text-muted-foreground">Uploading...</span>
                            </div>
                          ) : (
                            <ImagePlus className={`w-5 h-5 ${isDragging ? 'text-primary' : 'text-muted-foreground'}`} />
                          )}
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*,video/*"
                            onChange={handleImageUpload}
                            disabled={isUploadingImage}
                            className="hidden"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Rich Text Editor Equivalent */}
                <div className="space-y-2 pt-2 border-t border-border">
                  <label className="text-sm font-medium">Rich Blog Content (Markdown Optional)</label>
                  <textarea 
                    name="content" 
                    value={formData.content} 
                    onChange={handleChange} 
                    rows={8} 
                    placeholder="Write a detailed blog post about this project..."
                    className="w-full bg-background/50 border border-border rounded-lg px-3 py-2 text-sm font-mono" 
                  />
                  <p className="text-xs text-muted-foreground">This content will be displayed when visitors click to view the full project page.</p>
                </div>

              </form>
            </div>

            <div className="p-6 border-t border-border flex justify-end gap-3 bg-secondary/20 shrink-0">
              <button type="button" onClick={handleCloseModal} className="px-4 py-2 border border-border hover:bg-secondary rounded-lg transition-colors">
                Cancel
              </button>
              <button type="submit" form="project-form" disabled={isSubmitting || isUploadingImage} className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50">
                {(isSubmitting || isUploadingImage) && <Loader2 className="w-4 h-4 animate-spin" />}
                {editingProject ? "Save Changes" : "Create Project"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
