import type { Project } from "../types/types";




export default function ProjectCard({ data }: { data: Project }) {
  return (
    <div>  
      <a
        href={data.projectUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="h-full flex flex-col group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm transition hover:scale-[1.02]"
      >
        {/* Media container */}
        <div className="relative aspect-video w-full overflow-hidden">
          {/* Thumbnail image */}
          <img
            src={data.imageUrl}
            alt={data.title}
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-0"
          />

          {/* Hover video */}
          <video
            src={data.videoUrl}
            muted
            loop
            playsInline
            autoPlay
            preload="none"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 p-4">
          <h3 className="text-lg font-semibold text-white">
            {data.title}
          </h3>

          <p className="line-clamp-2 mt-2 text-sm text-white/80">
            {data.description}
          </p>

          <div className="mt-auto pt-4 flex items-center gap-2 text-sm text-white/70">
            <span className="rounded-md border border-white/20 px-2 py-1">
              View project →
            </span>
          </div>
        </div>
      </a>
   </div>
  );
}