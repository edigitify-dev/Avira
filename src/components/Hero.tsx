import { EditableText, EditableLink } from "@/components/cms/Editable";
import { Section } from "@/components/Section";
import { StaggerItem } from "@/components/motion/StaggerItem";
import { HeroIcon } from "@/components/home/HeroIcon";

export function Hero() {
  return (
    <Section
      theme="light"
      size="spacious"
      stagger
      staggerChildren={0.15}
      className="isolate grid grid-cols-2 items-center gap-x-8 gap-y-12 overflow-hidden lg:min-h-[46rem] lg:grid-cols-12 lg:gap-8"
    >
      <StaggerItem variant="scaleIn" className="lg:col-span-3 lg:self-start">
        <div className="mx-auto flex aspect-square w-full max-w-48 items-center justify-center text-forest/85 sm:max-w-60 lg:-mt-6 lg:max-w-72">
          <HeroIcon variant="balance" className="size-32 sm:size-40 lg:size-48" />
        </div>
      </StaggerItem>

      <StaggerItem className="order-first col-span-2 lg:order-none lg:col-span-6">
        <h1 className="font-serif text-2xl leading-[1.35] text-ink sm:text-3xl lg:text-[2.75rem] lg:leading-[1.22]"><EditableText id="components-Hero-1">{"Avira stands for strength and resolve - qualities reflected in clear thinking, sound judgment and purposeful advocacy."}</EditableText></h1>
        <div className="mt-10 flex items-center">
          <EditableLink contentId="components-Hero-2" nextLink
            href="/about"
            className="inline-flex shrink-0 items-center gap-2 border border-forest/35 px-6 py-3 font-sans text-sm font-medium text-forest outline-offset-4 transition-colors hover:border-forest hover:bg-forest hover:text-cream focus-visible:outline-2 focus-visible:outline-forest motion-reduce:transition-none"
          ><EditableText id="components-Hero-3">{"Learn More"}</EditableText><span aria-hidden>→</span>
          </EditableLink>
        </div>
      </StaggerItem>

      <StaggerItem variant="scaleIn" className="lg:col-span-3 lg:self-end lg:pt-24">
        <div className="mx-auto flex aspect-square w-full max-w-48 items-center justify-center text-forest/85 sm:max-w-60 lg:max-w-72">
          <HeroIcon variant="advocacy" className="size-32 sm:size-40 lg:size-48" />
        </div>
      </StaggerItem>
    </Section>
  );
}
