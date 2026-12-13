import Image from "next/image";

// Drawn covers for projects that don't have screenshots yet.

export function RangeDayArt() {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-4 bg-[radial-gradient(circle_at_30%_20%,rgba(34,211,238,0.25),transparent_60%),linear-gradient(135deg,#0b1a2a,#0d2a22)] p-6">
      <div className="w-40 rounded-2xl border border-white/10 bg-white/5 p-3 text-white backdrop-blur">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan">Busyness</p>
        <div className="mt-2 flex h-14 items-end gap-1" aria-hidden="true">
          {[30, 45, 70, 90, 60, 40, 25].map((h, i) => (
            <span key={i} className="flex-1 rounded-sm bg-gradient-to-t from-cyan to-lime" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
      <div className="hidden w-44 space-y-2 sm:block" aria-hidden="true">
        {["Book a session", "Upcoming events", "Reserve gear"].map((t) => (
          <div key={t} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-white/90">
            {t}
          </div>
        ))}
      </div>
      <span className="absolute bottom-3 right-3 rounded-md bg-black/50 px-2 py-1 text-[11px] text-white/80">Screenshots soon</span>
    </div>
  );
}

export function BrutalBlendsArt() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_70%_30%,rgba(239,68,68,0.35),transparent_55%),linear-gradient(135deg,#1a0d0a,#2a1208)]">
      <p className="font-display text-5xl font-bold uppercase tracking-tight text-white/90 sm:text-6xl">Brutal Blends</p>
      <span className="absolute bottom-3 right-3 rounded-md bg-black/50 px-2 py-1 text-[11px] text-white/80">Product photos soon</span>
    </div>
  );
}

export function LeanSixSigmaArt() {
  const steps = ["Define", "Measure", "Analyze", "Improve", "Control"];
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[linear-gradient(135deg,#0f1624,#141b2e)] p-6">
      <ol className="flex flex-wrap items-center justify-center gap-2">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-2">
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm font-semibold text-white">
              <span className="text-gradient">{s[0]}</span>
              {s.slice(1)}
            </span>
            {i < steps.length - 1 && <span className="text-white/30" aria-hidden="true">›</span>}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ArcadeArt() {
  const shots = [
    { src: "/projects/paper-plane/title.webp", alt: "Paper Plane title screen" },
    { src: "/projects/pocket-tour/title.webp", alt: "Pocket Tour golf title screen" },
    { src: "/projects/pocket-drive/title.webp", alt: "Pocket Drive car game menu" },
  ];
  return (
    <div className="absolute inset-0 grid grid-cols-2 grid-rows-[3fr_2fr] gap-2 bg-[#1a1033] p-2">
      {shots.map((s, i) => (
        <div key={s.src} className={`relative overflow-hidden rounded-xl ${i === 0 ? "col-span-2" : ""}`}>
          <Image
            src={s.src}
            alt={s.alt}
            fill
            sizes={i === 0 ? "(min-width: 768px) 560px, 100vw" : "(min-width: 768px) 280px, 50vw"}
            className="object-cover transition duration-500 group-hover:scale-[1.04]"
          />
        </div>
      ))}
    </div>
  );
}
