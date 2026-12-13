import { experience, leadership } from "@/content/profile";
import { Reveal } from "./Reveal";

export function Experience() {
  return (
    <div className="mt-12 grid gap-12 lg:grid-cols-[1.6fr_1fr]">
      <ol className="relative border-l border-line pl-8">
        {experience.map((job, i) => (
          <Reveal key={job.org} delay={i * 0.05} className="relative pb-12 last:pb-0">
            <li className="list-none">
              <span
                aria-hidden="true"
                className={`absolute -left-[39px] top-1.5 size-3.5 rounded-full border-2 border-bg ${i === 0 ? "bg-gradient-accent" : "bg-muted/60"}`}
              />
              <p className="text-sm font-medium text-accent-text">
                {job.when || "Dates coming"}
                {job.where && <span className="text-muted"> · {job.where}</span>}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold tracking-tight">{job.role}</h3>
              <p className="text-muted">
                {job.org}
                {job.blurb && <span>. {job.blurb}</span>}
              </p>
              <ul className="mt-4 space-y-2.5">
                {job.points.map((pt) => (
                  <li key={pt} className="flex gap-3 text-[15px] leading-relaxed">
                    <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-cyan" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </li>
          </Reveal>
        ))}
      </ol>

      <Reveal>
        <div className="rounded-3xl border border-line bg-card p-6 sm:p-8 lg:sticky lg:top-24">
          <h3 className="font-display text-xl font-bold tracking-tight">Leadership and clubs</h3>
          <ul className="mt-5 space-y-5">
            {leadership.map((l) => (
              <li key={l.org}>
                <p className="font-semibold">{l.org}</p>
                <p className="text-[15px] text-muted">{l.role}</p>
                {l.detail && <p className="text-sm text-muted">{l.detail}</p>}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </div>
  );
}
