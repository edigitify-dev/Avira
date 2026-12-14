import Image from "next/image";
import { EditableText } from "@/components/cms/Editable";
import { Section } from "@/components/Section";
import { StaggerItem } from "@/components/motion/StaggerItem";

export function Hero() {
  return (
    <Section
      theme="light"
      size="spacious"
      stagger
      staggerChildren={0.15}
      className="isolate grid items-center overflow-hidden lg:min-h-[46rem] lg:grid-cols-12 lg:gap-8"
    >
      <Image
        src="/hbg.png"
        alt=""
        fill
        sizes="100vw"
        loading="eager"
        fetchPriority="high"
        className="pointer-events-none -z-10 select-none object-cover opacity-50"
      />

      <StaggerItem className="lg:col-span-6 lg:col-start-4">
        <h1 className="font-serif text-2xl leading-[1.35] text-ink sm:text-3xl lg:text-[calc(2.25rem_+_var(--site-font-increase))] lg:leading-[1.22]"><EditableText id="components-Hero-1">{"Avira draws on strength and resolve, bringing a considered perspective to the practice of law, grounded in principle and guided by purpose."}</EditableText></h1>
      </StaggerItem>
    </Section>
  );
}
