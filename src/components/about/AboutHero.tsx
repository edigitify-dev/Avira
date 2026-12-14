import Image from "next/image";
import { EditableText } from "@/components/cms/Editable";
import { Section } from "@/components/Section";
import { StaggerItem } from "@/components/motion/StaggerItem";

export function AboutHero() {
  return (
    <Section
      theme="white"
      size="spacious"
      stagger
      staggerChildren={0.15}
      className="isolate grid items-center overflow-hidden pb-64 sm:pb-96 lg:min-h-[46rem] lg:grid-cols-12 lg:gap-8 lg:pb-44"
    >
      <Image
        src="/patterns/about-hero-white-background.png"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        loading="eager"
        fetchPriority="high"
        className="pointer-events-none -z-10 select-none object-contain object-bottom opacity-50 lg:object-cover lg:object-center"
      />

      <StaggerItem className="relative lg:col-span-5">
        <p className="font-sans text-sm font-medium uppercase tracking-[0.2em] text-rust"><EditableText id="components-about-AboutHero-1">{"About Us"}</EditableText></p>
        <h1 className="mt-5 font-serif text-5xl leading-[1.05] text-ink sm:text-6xl lg:text-6xl"><EditableText id="components-about-AboutHero-2">{"Who we are"}</EditableText></h1>
        <p className="mt-7 max-w-md text-justify font-sans text-base leading-7 text-ink"><EditableText id="components-about-AboutHero-3">{"The name Avira draws on the ideas of strength and resolve. For us, these qualities find expression in the discipline required to arrive at a considered position and the conviction with which we approach our work. It is in this spirit that we think, advise and advocate."}</EditableText></p>
        <p className="mt-5 max-w-md text-justify font-sans text-base leading-7 text-ink"><EditableText id="components-about-AboutHero-4">{"Avira Law is an Indian law firm advising and representing Indian and international businesses, institutions and individuals. Our practice spans contentious, transactional and advisory matters, drawing on professional experience across a range of legal disciplines and industry sectors."}</EditableText></p>
        <p className="mt-5 max-w-md text-justify font-sans text-base leading-7 text-ink"><EditableText id="components-about-AboutHero-5">{"The firm was founded on a belief in the value of good and trusted counsel. We take an interest in the businesses, institutions and people we advise, and in the developments that shape their affairs. This breadth of interest is a defining part of Avira's identity and informs the perspective we bring to legal practice."}</EditableText></p>
      </StaggerItem>
    </Section>
  );
}
