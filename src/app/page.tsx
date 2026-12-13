import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { Work } from "@/components/Work";
import { Experience } from "@/components/Experience";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Section id="work" eyebrow="Work" title="Things I've built">
        <Work />
      </Section>
      <Section id="experience" eyebrow="Experience" title="Where I've worked">
        <Experience />
      </Section>
      <Section id="about" eyebrow="About" title="A bit about me">
        <About />
      </Section>
      <Section id="contact" eyebrow="Contact" title="Let's talk">
        <Contact />
      </Section>
    </>
  );
}
