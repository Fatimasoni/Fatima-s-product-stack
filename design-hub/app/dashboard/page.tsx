import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Header } from "@/components/Header";
import { ToolsGrid } from "@/components/ToolsGrid";
import { ProjectsGrid } from "@/components/ProjectsGrid";

export default async function Dashboard() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    return null;
  }

  const projects = await prisma.project.findMany({
    where: {
      userId: session.user.id,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Design Tools</h2>
          <ToolsGrid />
        </section>

        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Prototypes</h2>
            <a
              href="/dashboard/new"
              className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 text-sm font-medium"
            >
              + New Project
            </a>
          </div>
          <ProjectsGrid projects={projects} />
        </section>
      </main>
    </div>
  );
}
