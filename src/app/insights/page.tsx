import type { Metadata } from "next";
import { EditableText } from "@/components/cms/Editable";
import { Section } from "@/components/Section";
import { StaggerItem } from "@/components/motion/StaggerItem";
import { BrandWatermark } from "@/components/BrandWatermark";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Insights | Avira Law",
  description: "Insights from Avira Law. Our perspectives and updates are coming soon.",
};

export default function InsightsPage() {
  return (
    <div className="flex flex-1 flex-col">
      <main>
        <Section theme="light" size="spacious" stagger className="isolate overflow-hidden lg:flex lg:min-h-[46rem] lg:flex-col lg:justify-center">
          <BrandWatermark tone="deep-teal" />
          <div className="mx-auto grid w-full max-w-[88rem] gap-7 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-20">
            <StaggerItem className="flex flex-col items-start text-left">
              <p className="font-sans text-sm font-medium uppercase tracking-[0.2em] text-forest"><EditableText id="app-insights-page-1">{"Letters on Law"}</EditableText></p>
              <h1 className="-ml-1 mt-5 font-serif text-6xl leading-[1.02] tracking-tight text-ink sm:text-8xl"><EditableText id="app-insights-page-2">{"Insights"}</EditableText></h1>
            </StaggerItem>
            <StaggerItem>
              <h2 className="font-serif text-4xl leading-tight text-forest sm:text-5xl"><EditableText id="app-insights-coming-soon-title">{"Coming soon"}</EditableText></h2>
              <p className="mt-5 max-w-md font-sans text-base leading-8 text-ink/90"><EditableText id="app-insights-coming-soon-description">{"Our perspectives and updates will be published here soon."}</EditableText></p>
            </StaggerItem>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
