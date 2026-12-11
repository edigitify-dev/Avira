import { EditableText } from "@/components/cms/Editable";
import { Section } from "@/components/Section";
import { StaggerItem } from "@/components/motion/StaggerItem";
import { BrandWatermark } from "@/components/BrandWatermark";

export function ServicesHero() {
  return (
    <Section
      theme="light"
      size="spacious"
      stagger
      staggerChildren={0.15}
      className="isolate overflow-hidden lg:flex lg:min-h-[46rem] lg:flex-col lg:justify-center"
    >
      <BrandWatermark tone="deep-teal" />
      <div className="mx-auto grid w-full max-w-[88rem] items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <StaggerItem className="lg:col-span-7">
          <div className="flex items-center gap-5">
            <p className="font-sans text-sm font-medium uppercase tracking-[0.2em] text-rust"><EditableText id="components-services-ServicesHero-eyebrow">{"Our Expertise"}</EditableText></p>
            <span className="block h-px w-14 bg-rust/50" />
          </div>
          <h1 className="mt-5 font-serif text-5xl leading-[1.05] text-ink sm:text-6xl lg:text-[calc(4.25rem_-_2px_+_var(--site-font-increase))]"><EditableText id="components-services-ServicesHero-heading">{"What we do"}</EditableText></h1>
        </StaggerItem>

        <StaggerItem className="lg:col-span-5">
          <p className="max-w-md border-l-2 border-rust pl-6 font-sans text-base leading-7 text-ink/90"><EditableText id="components-services-ServicesHero-3">{"Our practice spans a range of legal disciplines, with expertise across contentious, transactional and advisory matters."}</EditableText></p>
        </StaggerItem>
      </div>
    </Section>
  );
}
