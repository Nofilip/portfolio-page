import { useEffect, useState } from "react";
import ProjectCard from "../components/ProjectCard";
import type { Project } from "../types/types";
import { getProjects } from "../lib/api/projects";


export default function ProjectsPage() {

  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

       async function load() {
      try {
        setLoading(true);
        setError(null);

        const data = await getProjects();
        if (isMounted) setProjects(data);
      } catch (err) {
        if (isMounted) setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    load();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="mx-auto max-w-6xl mt-20">
      <h1 className="text-3xl font-bold text-white text-center">
        All Projects
      </h1>

      {loading && (
        <p className="mt-6 text-center text-white/70">Loading projects...</p>
      )}

      {error && (
        <p className="mt-6 text-center text-red-300">{error}</p>
      )}

      {!loading && !error && (
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} data={project} />
          ))}
        </div>
      )}
    </div>
  );
}
