import { getProjects } from "@/lib/projects";
import { currentlyBuilding } from "@/content/profile";
import { ProjectCard } from "./ProjectCard";
import { ArcadeArt, BrutalBlendsArt, FlipSeakArt, LeanSixSigmaArt, TidyArt } from "./ProjectArt";
import { Reveal } from "./Reveal";

const art: Record<string, React.ReactNode> = {
  "pocket-arcade": <ArcadeArt />,
  flipseak: <FlipSeakArt />,
  tidy: <TidyArt />,
  "brutal-blends": <BrutalBlendsArt />,
  "superfly-lean-six-sigma": <LeanSixSigmaArt />,
};

export function Work() {
  const projects = getProjects();
  return (
    <>
      <div className="mt-12 grid gap-5 md:grid-cols-[repeat(4,minmax(0,1fr))]">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 0.06} className={p.size === "large" ? "md:col-span-2 md:row-span-2 grid min-w-0" : p.size === "wide" ? "md:col-span-2 grid min-w-0" : "grid min-w-0"}>
            <ProjectCard project={p} art={art[p.slug]} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-16">
        <h3 className="font-display text-2xl font-bold tracking-tight">Currently building</h3>
        <ul className={`mt-5 grid gap-4 ${currentlyBuilding.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {currentlyBuilding.map((c) => (
            <li key={c.title} className="rounded-2xl border border-line bg-card p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold">{c.title}</p>
                <span className="flex items-center gap-1.5 text-xs text-muted">
                  <span className={`size-2 rounded-full ${c.status === "In progress" ? "bg-lime" : "bg-muted/50"}`} aria-hidden="true" />
                  {c.status}
                </span>
              </div>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{c.note}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </>
  );
}
