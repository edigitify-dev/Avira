import { EditableText } from "@/components/cms/Editable";
import { Compass, MessageSquare, Scale, Telescope } from "lucide-react";
import { Section } from "@/components/Section";
import { StaggerItem } from "@/components/motion/StaggerItem";

const values = [
  {
    icon: Compass,
    title: "We look beyond the law",
    body: "Our interest extends beyond the legal questions on which we advise. We value an understanding of what matters to those we represent and the considerations that shape their decisions.",
  },
  {
    icon: MessageSquare,
    title: "We are candid",
    body: "Our advice is grounded in a considered assessment of the law and expressed with clarity. We regard candour as fundamental to the trust placed in us as counsel.",
  },
  {
    icon: Scale,
    title: "We advocate with conviction",
    body: "For us, conviction comes from a command of the facts and the law, clarity of argument and confidence in the position we advance.",
  },
  {
    icon: Telescope,
    title: "We take the long view",
    body: "Immediate outcomes are important, but so too is what follows from them. We bring this perspective to the advice we give and the positions we advance.",
  },
];

export function ValuesSection() {
  return (
    <Section
      theme="forest"
      topLine
      stagger
      staggerChildren={0.12}
      className="flex flex-col items-center gap-16"
    >
      <StaggerItem className="max-w-xl text-center">
        <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-cream/90"><EditableText id="components-about-ValuesSection-1">{"What we stand for"}</EditableText></p>
        <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl"><EditableText id="components-about-ValuesSection-2">{"The principles behind the practice"}</EditableText></h2>
      </StaggerItem>

      <div className="grid w-full grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {values.map(({ icon: Icon, title, body }) => (
          <StaggerItem key={title} className="flex flex-col items-start">
            <Icon className="h-7 w-7 text-cream/90" strokeWidth={1.5} />
            <p className="mt-6 font-serif text-xl text-cream"><EditableText id="components-about-ValuesSection-4" dynamic>{title}</EditableText></p>
            <p className="mt-4 font-sans text-sm leading-6 text-cream/90">
              <EditableText id="components-about-ValuesSection-5" dynamic>{body}</EditableText>
            </p>
          </StaggerItem>
        ))}
      </div>
    </Section>
  );
}
