import Image from "next/image";
import { EditableText } from "@/components/cms/Editable";
import { Section } from "@/components/Section";
import { StaggerItem } from "@/components/motion/StaggerItem";

export function Hero() {
  return (
    <Section
      theme="light"
      size="default"
      stagger
      staggerChildren={0.15}
      className="isolate grid items-start overflow-hidden max-sm:!pt-40 max-sm:pb-24 sm:items-center sm:py-44 lg:min-h-[46rem] lg:grid-cols-12 lg:gap-8"
    >
      <Image
        src="/hbg.png"
        alt=""
        fill
        sizes="100vw"
        loading="eager"
        fetchPriority="high"
        className="pointer-events-none z-0 select-none object-cover object-left opacity-60 sm:-z-10 sm:object-center sm:opacity-50"
      />

      <StaggerItem className="relative z-10 mx-auto max-w-[34rem] text-center sm:mx-0 sm:max-w-none sm:text-left lg:col-span-6 lg:col-start-4">
        <h1 className="font-serif text-2xl leading-[1.35] text-ink sm:text-3xl lg:text-[calc(2.25rem_+_var(--site-font-increase))] lg:leading-[1.22]"><EditableText id="components-Hero-1">{"Avira draws on strength and resolve, bringing a considered perspective to the practice of law, grounded in principle and guided by purpose"}</EditableText></h1>
      </StaggerItem>
    </Section>
  );
}
