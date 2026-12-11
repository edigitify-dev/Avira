import Image from "next/image";
import { EditableText } from "@/components/cms/Editable";
import { Section } from "@/components/Section";
import { StaggerItem } from "@/components/motion/StaggerItem";
import aboutHeroPattern from "../../../public/patterns/about-hero.png";

export function AboutHero() {
  return (
    <Section
      theme="white"
      size="spacious"
      stagger
      staggerChildren={0.15}
      className="isolate grid items-center gap-16 overflow-hidden lg:min-h-[46rem] lg:grid-cols-12 lg:gap-8"
    >
      <StaggerItem className="lg:col-span-5">
        <p className="font-sans text-sm font-medium uppercase tracking-[0.2em] text-rust"><EditableText id="components-about-AboutHero-1">{"About Us"}</EditableText></p>
        <h1 className="mt-5 font-serif text-5xl leading-[1.05] text-ink sm:text-6xl lg:text-6xl"><EditableText id="components-about-AboutHero-2">{"Who we are"}</EditableText></h1>
        <p className="mt-7 max-w-md font-sans text-base leading-7 text-ink"><EditableText id="components-about-AboutHero-3">{"The name Avira draws on the ideas of strength and resolve. For us, these qualities find expression in the discipline required to arrive at a considered position and the conviction with which we approach our work. It is in this spirit that we think, advise and advocate."}</EditableText></p>
        <p className="mt-5 max-w-md font-sans text-base leading-7 text-ink"><EditableText id="components-about-AboutHero-4">{"Avira Law is an Indian law firm advising and representing Indian and international businesses, institutions and individuals. Our practice spans contentious, transactional and advisory matters, drawing on professional experience across a range of legal disciplines and industry sectors."}</EditableText></p>
        <p className="mt-5 max-w-md font-sans text-base leading-7 text-ink"><EditableText id="components-about-AboutHero-5">{"The firm was founded on a belief in the value of good and trusted counsel. We take an interest in the businesses, institutions and people we advise, and in the developments that shape their affairs. This breadth of interest is a defining part of Avira's identity and informs the perspective we bring to legal practice."}</EditableText></p>
      </StaggerItem>

      <StaggerItem variant="scaleIn" className="flex items-center justify-center lg:col-span-7">
        <div className="flex aspect-square w-full max-w-lg items-center justify-center">
          <Image
            src={aboutHeroPattern}
            alt=""
            aria-hidden="true"
            sizes="(min-width: 1024px) 384px, (min-width: 640px) 320px, 256px"
            className="pattern-engraving pointer-events-none h-auto w-full max-w-64 select-none object-contain sm:max-w-80 lg:max-w-96"
          />
        </div>
      </StaggerItem>
    </Section>
  );
}
