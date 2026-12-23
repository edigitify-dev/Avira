import { EditableText, EditableLink } from "@/components/cms/Editable";
import { Section } from "@/components/Section";
import { StaggerItem } from "@/components/motion/StaggerItem";

export function InsightsPreview() {
  return (
    <Section theme="light" stagger staggerChildren={0.12} className="flex flex-col gap-14">
      <StaggerItem className="max-w-2xl">
        <h2 className="font-serif text-4xl leading-tight text-ink sm:text-5xl"><EditableText id="components-home-InsightsPreview-1">{"Insights"}</EditableText></h2>
      </StaggerItem>

      <StaggerItem>
        <p className="font-serif text-3xl leading-tight text-forest sm:text-4xl"><EditableText id="components-home-InsightsPreview-coming-soon">{"Coming soon"}</EditableText></p>
        <p className="mt-4 max-w-xl font-sans text-base leading-8 text-ink/90"><EditableText id="components-home-InsightsPreview-coming-soon-description">{"Our perspectives and updates will be published here soon."}</EditableText></p>
      </StaggerItem>

      <StaggerItem>
        <EditableLink contentId="components-home-InsightsPreview-3" nextLink
          href="/insights"
          className="inline-flex items-center gap-2 border border-forest/35 px-6 py-3 font-sans text-sm font-medium text-forest outline-offset-4 transition-colors hover:border-forest hover:bg-forest hover:text-cream focus-visible:outline-2 focus-visible:outline-forest motion-reduce:transition-none"
        ><EditableText id="components-home-InsightsPreview-coming-soon-link">{"View Insights"}</EditableText><span aria-hidden>→</span>
        </EditableLink>
      </StaggerItem>
    </Section>
  );
}
