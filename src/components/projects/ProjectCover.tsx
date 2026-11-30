import { Smartphone } from "lucide-react";
import PhoneFrame from "@/components/ui/PhoneFrame";
import type { Project } from "@/types/project";

/**
 * Gradient stage with up to two real screenshots rising from the bottom edge.
 * Projects without screenshots get a typographic cover instead of stock imagery.
 */
export default function ProjectCover({
  project,
  sizes = "(min-width: 1024px) 220px, 40vw",
  priority = false,
  className = "aspect-[16/11]",
}: {
  project: Project;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const shots = project.images.slice(0, 2);

  return (
    <div
      className={`relative overflow-hidden rounded-[1.1rem] border border-border bg-[#0b0f1f] ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 20% 0%, rgba(139,92,246,0.28) 0%, transparent 55%), radial-gradient(90% 80% at 100% 100%, rgba(59,130,246,0.25) 0%, transparent 60%)",
        }}
      />
      <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-60" />

      {shots.length > 0 ? (
        <div className="absolute inset-x-0 top-[12%] flex justify-center gap-[5%] transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          {shots.map((img, i) => (
            <PhoneFrame
              key={img.src}
              image={img}
              sizes={sizes}
              priority={priority && i === 0}
              className={`w-[38%] ${shots.length > 1 && i === 1 ? "translate-y-[8%]" : ""}`}
            />
          ))}
        </div>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border-strong bg-white/5 text-cyan">
            <Smartphone size={26} aria-hidden="true" />
          </span>
          <span className="text-gradient text-2xl font-semibold tracking-tight">{project.title}</span>
          <span className="text-xs text-subtle">{project.platforms.join(" · ")}</span>
        </div>
      )}
    </div>
  );
}
