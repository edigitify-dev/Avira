import { EditableText } from "@/components/cms/Editable";
import { Section } from "@/components/Section";
import { StaggerItem } from "@/components/motion/StaggerItem";

export function OurApproach() {
  return (
    <Section
      theme="light"
      topLine
      stagger
      staggerChildren={0.15}
      className="grid gap-12 lg:grid-cols-12 lg:gap-24"
    >
      <StaggerItem className="lg:col-span-5">
        <h2 className="font-serif text-4xl leading-tight text-ink sm:text-5xl"><EditableText id="components-about-OurApproach-1">{"Our approach"}</EditableText></h2>
      </StaggerItem>

      <StaggerItem className="flex flex-col gap-5 lg:col-span-7">
        <p className="font-sans text-base leading-7 text-ink/90"><EditableText id="components-about-OurApproach-2">{"We approach every engagement with discipline, independent judgment, close attention to detail and a commitment to the highest standards of legal practice."}</EditableText></p>
        <p className="font-sans text-base leading-7 text-ink/90"><EditableText id="components-about-OurApproach-3">{"Our advice and representation draw on a thorough understanding of the law, rigorous research and analysis, with particular emphasis on the strength and clarity of our reasoning and precision in drafting and advocacy."}</EditableText></p>
        <p className="font-sans text-base leading-7 text-ink/90"><EditableText id="components-about-OurApproach-4">{"Legal questions rarely exist in isolation. Our work takes into account the wider context in which they arise, including the immediate objectives of an engagement and the longer-term interests of those we advise."}</EditableText></p>
        <p className="font-sans text-base leading-7 text-ink/90"><EditableText id="components-about-OurApproach-5">{"We value the relationships we build through our practice and the candour, mutual respect, and trust that underpin them."}</EditableText></p>
      </StaggerItem>
    </Section>
  );
}
