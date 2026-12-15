import { experience, leadership } from "@/content/profile";
import { Reveal } from "./Reveal";

export function Experience() {
  const main = experience.filter((e) => e.highlight);
  const earlier = experience.filter((e) => !e.highlight);
  return (
    <div className="mt-12 grid gap-12 lg:grid-cols-[1.6fr_1fr]">
      <div>
      <ol className="relative border-l border-line pl-8">
        {main.map((job, i) => (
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

      {earlier.length > 0 && (
        <Reveal className="mt-12">
          <h3 className="font-display text-xl font-bold tracking-tight">Earlier experience</h3>
          <ul className="mt-4 divide-y divide-line rounded-2xl border border-line bg-card">
            {earlier.map((job) => (
              <li key={job.org} className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <div>
                  <p className="font-semibold">
                    {job.role ? `${job.role}, ` : ""}
                    {job.org}
                  </p>
                  {job.points.length > 0 && <p className="text-[15px] text-muted">{job.points.join(" ")}</p>}
                </div>
                <p className="shrink-0 text-sm text-muted">{[job.when, job.where].filter(Boolean).join(" · ")}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      )}
      </div>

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
