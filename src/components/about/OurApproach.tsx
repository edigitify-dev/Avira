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
        <p className="font-sans text-base leading-7 text-ink/90"><EditableText id="components-about-OurApproach-2">{"We bring a high degree of engagement to the matters we undertake, drawing on the breadth of our experience and the depth of our expertise. We value the confidence placed in us by those we advise and represent."}</EditableText></p>
        <p className="font-sans text-base leading-7 text-ink/90"><EditableText id="components-about-OurApproach-3">{"We place particular importance on the substance of our legal work. The strength of our advice and representation rests on a thorough command of the law, careful research and analysis, and precision in drafting and advocacy. The quality of what we deliver is, for us, the fullest expression of our expertise."}</EditableText></p>
        <p className="font-sans text-base leading-7 text-ink/90"><EditableText id="components-about-OurApproach-4">{"An appreciation of the commercial and strategic dimensions of legal matters informs our practice. We consider the implications of legal decisions in their broader context, with an understanding of their significance both now and over time."}</EditableText></p>
        <p className="font-sans text-base leading-7 text-ink/90"><EditableText id="components-about-OurApproach-5">{"We value directness in our professional relationships and candour in the views we express. Our emphasis is on clear and considered counsel, informed by sound professional judgment."}</EditableText></p>
      </StaggerItem>
    </Section>
  );
}
