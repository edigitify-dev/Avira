import { EditableText, EditableLink } from "@/components/cms/Editable";
import { Section } from "@/components/Section";
import { StaggerItem } from "@/components/motion/StaggerItem";
import { VIKRAM_BIO } from "@/components/about/VikramProfile";

export function VikramCard() {
  return (
    <Section
      theme="ivory"
      stagger
      staggerChildren={0.15}
      className="grid gap-12 lg:grid-cols-12 lg:gap-24"
    >
      <StaggerItem className="lg:col-span-5">
        <p className="font-sans text-sm font-medium uppercase tracking-[0.2em] text-forest"><EditableText id="components-home-VikramCard-1">{"Leadership"}</EditableText></p>
        <h2 className="mt-4 font-serif text-4xl leading-tight text-ink sm:text-5xl"><EditableText id="components-home-VikramCard-2">{"Vikram Shah"}</EditableText></h2>
        <p className="mt-3 font-sans text-xs font-medium uppercase tracking-[0.15em] text-ink/90"><EditableText id="components-home-VikramCard-3">{"Founding Partner"}</EditableText></p>
      </StaggerItem>

      <StaggerItem className="lg:col-span-7">
        <p className="text-justify font-serif text-2xl leading-[1.4] text-ink sm:text-[calc(2rem_-_2px_+_var(--site-font-increase))]"><EditableText id="components-home-VikramCard-4" dynamic>{VIKRAM_BIO}</EditableText></p>
        <EditableLink contentId="components-home-VikramCard-5" nextLink
          href="/about#vikram"
          className="mt-10 inline-flex items-center gap-2 border border-forest/35 px-6 py-3 font-sans text-sm font-medium text-forest outline-offset-4 transition-colors hover:border-forest hover:bg-forest hover:text-cream focus-visible:outline-2 focus-visible:outline-forest motion-reduce:transition-none"
        ><EditableText id="components-home-VikramCard-6">{"View profile"}</EditableText><span aria-hidden>→</span>
        </EditableLink>
      </StaggerItem>
    </Section>
  );
}
