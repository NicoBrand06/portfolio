import Image from "next/image";
import { quickFacts, skills } from "@/content/profile";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <div className="mt-12 grid items-start gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14">
      <Reveal>
        <div className="relative mx-auto max-w-sm overflow-hidden rounded-3xl border border-line md:max-w-none">
          <Image
            src="/photos/headshot.webp"
            alt="Nico in a suit in front of the Cal Poly sign at sunset"
            width={900}
            height={1200}
            sizes="(min-width: 768px) 420px, 90vw"
            className="h-auto w-full"
          />
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <div className="space-y-5 text-lg leading-relaxed">
          <p>
            I&apos;m an Industrial Technology and Packaging student at Cal Poly, and I want to be a product manager. I
            like finding the small annoying problem in a process and building the fix myself, whether that&apos;s a
            barcode system, a game or a yogurt pouch.
          </p>
          <p className="text-muted">
            I grew up in Mill Valley. I&apos;ve done beach cleanups with Surfrider since 2017, I run brotherhood events
            and the culinary committee at Alpha Sigma Phi, and I&apos;m taking Product School courses on the side. When
            I&apos;m not building something, I&apos;m probably on a golf course.
          </p>
        </div>

        <dl className="mt-8 grid gap-4 sm:grid-cols-2">
          {quickFacts.map((f) => (
            <div key={f.label} className="rounded-2xl border border-line bg-card p-4">
              <dt className="text-xs font-semibold uppercase tracking-wider text-accent-text">{f.label}</dt>
              <dd className="mt-1 text-[15px]">{f.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 space-y-4">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group}>
              <p className="text-sm font-semibold text-muted">{group}</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {items.map((s) => (
                  <li key={s} className="rounded-full border border-line px-3 py-1.5 text-sm">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
