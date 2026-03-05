import { getServerSession } from "next-auth/next";
import { authOptions } from "@/src/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, MessageSquare, Briefcase, LogOut } from "lucide-react";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-card/30 hidden md:flex flex-col">
        <div className="p-6 border-b border-border">
          <h2 className="font-display font-bold text-xl text-primary">Crestontech</h2>
          <p className="text-xs text-muted-foreground mt-1">Admin Dashboard</p>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/admin" className="flex items-center gap-3 px-4 py-3 text-sm rounded-md hover:bg-primary/10 hover:text-primary transition-colors">
            <LayoutDashboard className="w-4 h-4" />
            Overview
          </Link>
          <Link href="/admin/messages" className="flex items-center gap-3 px-4 py-3 text-sm rounded-md hover:bg-primary/10 hover:text-primary transition-colors">
            <MessageSquare className="w-4 h-4" />
            Messages
          </Link>
          <Link href="/admin/projects" className="flex items-center gap-3 px-4 py-3 text-sm rounded-md hover:bg-primary/10 hover:text-primary transition-colors">
            <Briefcase className="w-4 h-4" />
            Projects
          </Link>
        </nav>

        <div className="p-4 border-t border-border mt-auto">
          <Link href="/api/auth/signout" className="flex items-center gap-3 px-4 py-3 text-sm text-destructive hover:bg-destructive/10 rounded-md transition-colors">
            <LogOut className="w-4 h-4" />
            Sign Out
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto p-4 md:p-8">
        {children}
      </main>
    </div>
  );
}
