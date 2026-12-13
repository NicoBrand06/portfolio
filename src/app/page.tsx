import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";

function Placeholder({ text }: { text: string }) {
  return (
    <div className="mt-10 rounded-3xl border border-dashed border-line p-10 text-muted">{text}</div>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Section id="work" eyebrow="Work" title="Things I've built">
        <Placeholder text="Stage 2: bento grid of projects goes here." />
      </Section>
      <Section id="experience" eyebrow="Experience" title="Where I've worked">
        <Placeholder text="Stage 2: experience timeline goes here." />
      </Section>
      <Section id="about" eyebrow="About" title="A bit about me">
        <Placeholder text="Stage 2: about section goes here." />
      </Section>
      <Section id="contact" eyebrow="Contact" title="Let's talk">
        <Placeholder text="Stage 2: contact links go here." />
      </Section>
    </>
  );
}
