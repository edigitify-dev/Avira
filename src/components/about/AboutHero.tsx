import { EditableText } from "@/components/cms/Editable";
import { Section } from "@/components/Section";
import { StaggerItem } from "@/components/motion/StaggerItem";
import { AboutIcon } from "@/components/about/AboutIcon";

export function AboutHero() {
  return (
    <Section
      theme="white"
      size="spacious"
      stagger
      staggerChildren={0.15}
      className="isolate grid items-center gap-16 overflow-hidden lg:min-h-[46rem] lg:grid-cols-12 lg:gap-8 lg:py-24!"
    >
      <StaggerItem className="lg:col-span-5">
        <p className="font-sans text-sm font-medium uppercase tracking-[0.2em] text-rust"><EditableText id="components-about-AboutHero-1">{"About Us"}</EditableText></p>
        <h1 className="mt-5 font-serif text-5xl leading-[1.05] text-ink sm:text-6xl lg:text-[3.75rem]"><EditableText id="components-about-AboutHero-2">{"Who we are"}</EditableText></h1>
        <p className="mt-7 max-w-md font-sans text-base leading-7 text-ink/65"><EditableText id="components-about-AboutHero-3">{"Avira stands for strength and resolve - qualities reflected in clear thinking, sound judgment and purposeful advocacy."}</EditableText></p>
        <p className="mt-5 max-w-md font-sans text-base leading-7 text-ink/65"><EditableText id="components-about-AboutHero-4">{"Avira Law is an Indian law firm with a practice spanning corporate and commercial law, litigation and arbitration, white-collar and regulatory matters, investigations, corporate governance and employment. The firm advises Indian and international clients on domestic and cross-border matters, across both contentious and advisory work."}</EditableText></p>
      </StaggerItem>

      <StaggerItem variant="scaleIn" className="flex items-center justify-center lg:col-span-7">
        <div className="flex aspect-square w-full max-w-lg items-center justify-center text-forest/85">
          <AboutIcon variant="foundation" className="size-56 sm:size-72 lg:size-80" />
        </div>
      </StaggerItem>
    </Section>
  );
}
