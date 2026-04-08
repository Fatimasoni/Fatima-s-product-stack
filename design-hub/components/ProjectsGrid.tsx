"use client";

import Link from "next/link";
import { Project } from "@prisma/client";

interface ProjectsGridProps {
  projects: Project[];
}

export function ProjectsGrid({ projects }: ProjectsGridProps) {
  if (projects.length === 0) {
    return (
      <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
        <p className="text-gray-600 mb-4">No prototypes yet</p>
        <a
          href="/dashboard/new"
          className="inline-block px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800"
        >
          Create your first project
        </a>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <Link
          key={project.id}
          href={`/dashboard/project/${project.id}`}
          className="block group"
        >
          <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
          {project.thumbnail ? (
              <div
                className="w-full h-40 bg-cover bg-center"
                style={{ backgroundImage: `url(${project.thumbnail})` }}
              />
            ) : (
              <div className="w-full h-40 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                <span className="text-4xl">📦</span>
              </div>
            )}
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 group-hover:text-gray-700">
                {project.title}
              </h3>
              {project.description && (
                <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                  {project.description}
                </p>
              )}
              {project.toolType && (
                <p className="text-xs text-gray-500 mt-3 inline-block bg-gray-100 px-2 py-1 rounded">
                  {project.toolType}
                </p>
              )}
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
