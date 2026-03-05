import { getServerSession } from "next-auth";
import { authOptions } from "@/src/app/api/auth/[...nextauth]/route";
import { prisma } from "@/src/lib/prisma";
import { Mail, Clock, LayoutDashboard } from "lucide-react";

export default async function AdminOverviewPage() {
  const session = await getServerSession(authOptions);

  const stats = {
    totalProjects: await prisma.project.count(),
    recentProjects: await prisma.project.count({
      where: {
        createdAt: {
          gte: new Date(new Date().setDate(new Date().getDate() - 30)),
        },
      },
    }),
    totalMessages: await prisma.contactMessage.count(),
    recentMessages: await prisma.contactMessage.count({
      where: {
        createdAt: {
          gte: new Date(new Date().setDate(new Date().getDate() - 7)),
        },
      },
    }),
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back, {session?.user?.name || "Admin"}.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="bg-card/50 border border-border p-6 rounded-xl flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Total Projects</p>
            <p className="text-3xl font-bold mt-2">{stats.totalProjects}</p>
          </div>
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
            <LayoutDashboard className="w-6 h-6 text-primary" />
          </div>
        </div>
        
        <div className="bg-card/50 border border-border p-6 rounded-xl flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">New Projects (30d)</p>
            <p className="text-3xl font-bold mt-2">{stats.recentProjects}</p>
          </div>
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
            <Clock className="w-6 h-6 text-primary" />
          </div>
        </div>

        <div className="bg-card/50 border border-border p-6 rounded-xl flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Total Messages</p>
            <p className="text-3xl font-bold mt-2">{stats.totalMessages}</p>
          </div>
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
            <Mail className="w-6 h-6 text-primary" />
          </div>
        </div>

        <div className="bg-card/50 border border-border p-6 rounded-xl flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Recent Messages (7d)</p>
            <p className="text-3xl font-bold mt-2">{stats.recentMessages}</p>
          </div>
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
            <Clock className="w-6 h-6 text-primary" />
          </div>
        </div>
      </div>
    </div>
  );
}
