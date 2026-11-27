"use client";

import { useState, useMemo } from "react";
import { ALL_CATEGORIES, type Category, type Project } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { CategoryFilter } from "./CategoryFilter";

export function EcosystemGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Category | "All">("All");

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: projects.length };
    for (const cat of ALL_CATEGORIES) {
      c[cat] = projects.filter((p) => p.category === cat).length;
    }
    return c;
  }, [projects]);

  const filtered = useMemo(
    () => (active === "All" ? projects : projects.filter((p) => p.category === active)),
    [active, projects]
  );

  return (
    <div className="space-y-8">
      <CategoryFilter active={active} onChange={setActive} counts={counts} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="text-center text-slate-500 py-12">No projects in this category yet.</p>
      )}
    </div>
  );
}
