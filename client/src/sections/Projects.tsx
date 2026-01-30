import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";
import { getProjects } from "../lib/api/projects";
import type { Project } from "../types/types";

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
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

  const featured = projects.slice(0, 2); // ändra till 3 om du vill

  return (
    <div className="mx-auto max-w-6xl mt-20 px-4">
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-3xl font-bold text-white">My Projects</h2>

        <Link
          to="/projects"
          className="text-sm font-semibold text-white/80 hover:text-white hover:underline"
        >
          View all →
        </Link>
      </div>

      {loading && (
        <p className="mt-6 text-center text-white/70">Loading projects...</p>
      )}

      {error && (
        <p className="mt-6 text-center text-red-300">{error}</p>
      )}

      {!loading && !error && (
        <div className="items-stretch mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <ProjectCard key={project.id} data={project} />
          ))}
        </div>
      )}
    </div>
  );
}
