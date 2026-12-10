import { EditableImage, EditableText, EditableLink } from "@/components/cms/Editable";
import { ArrowUpRight, Mail, Minus, Plus } from "lucide-react";
import { Section } from "@/components/Section";
import { StaggerItem } from "@/components/motion/StaggerItem";

const VIKRAM_EMAIL = "vikram@aviralaw.com";
const VIKRAM_LINKEDIN = "https://www.linkedin.com/in/shah-vikram/";
const VIKRAM_PHOTO = "/img.jpg";
const VIKRAM_INTRO =
  "Vikram Shah is the Founding Partner of Avira Law and has over 11 years of experience across contentious, transactional and advisory work. He advises and represents Indian and global clients on corporate, commercial and regulatory matters.";
export const VIKRAM_BIO =
  "Vikram Shah is the Founding Partner of Avira Law and has over 11 years of experience across contentious, transactional and advisory work. He advises and represents Indian and global clients on corporate, commercial and regulatory matters. His work spans several industries, including power and renewable energy, oil and gas, infrastructure and construction, telecommunications, commodities trading, healthcare, education and technology.";

const biography = [
  VIKRAM_BIO,
  "Vikram has acted as counsel in domestic and international commercial arbitrations, including institutional arbitrations under the ICC, LCIA and SIAC Rules and ad hoc arbitrations, with seats in London, Singapore, Paris, Geneva, Dubai and India. He has represented clients in disputes arising from engineering, procurement and construction contracts, supply agreements, share purchase and shareholders’ agreements, joint ventures, project management agreements and other commercial arrangements. He has also represented investors in arbitration proceedings under bilateral investment treaties.",
  "Vikram regularly appears before the Supreme Court of India and various High Courts in commercial disputes and arbitration-related proceedings, including challenges to arbitral awards, enforcement and execution of domestic awards, and recognition and enforcement of foreign awards.",
  "His white-collar and regulatory practice encompasses matters involving money laundering, foreign exchange violations, bribery, corruption and other economic offences. He represents companies, directors and promoters in investigations by the Enforcement Directorate and the Economic Offences Wing, and in proceedings before adjudicating authorities, appellate tribunals and courts. He also conducts internal and forensic investigations for multinational companies involving allegations of corporate fraud, misappropriation of funds and compliance failures.",
  "Vikram advises on corporate and commercial transactions, investments, joint ventures and other business arrangements, including transaction structuring and the drafting and negotiation of agreements. His advisory work extends to corporate governance, directors’ duties and liabilities, contractual risk allocation, and statutory and regulatory compliance. His background in commercial disputes and regulatory enforcement informs his approach to transactional and corporate advisory matters.",
  "Prior to founding Avira Law, Vikram was a Principal Associate at Cyril Amarchand Mangaldas. He previously practised with Shardul Amarchand Mangaldas and DSK Legal.",
];

export function VikramProfile() {
  return (
    <Section
      theme="dark"
      stagger
      amount={0.1}
      staggerChildren={0.15}
      id="vikram"
      className="scroll-mt-24 grid items-start gap-10 md:grid-cols-12 md:gap-12 lg:gap-20"
    >
      <StaggerItem variant="scaleIn" className="md:col-span-5 lg:col-span-4">
        <div className="relative aspect-4/5 w-full max-w-72 overflow-hidden md:max-w-sm">
          <EditableImage contentId="components-about-VikramProfile-1"
            src={VIKRAM_PHOTO}
            alt="Vikram Shah, Founding Partner"
            fill
            sizes="(min-width: 1536px) 384px, (min-width: 768px) 30vw, 288px"
            className="object-cover grayscale"
          />
        </div>
      </StaggerItem>

      <StaggerItem className="min-w-0 md:col-span-7 lg:col-span-8">
        <div className="max-w-2xl">
          <p
            className="font-sans text-sm font-medium uppercase tracking-[0.2em] text-cream/70"
          ><EditableText id="components-about-VikramProfile-2">{"Leadership"}</EditableText></p>
          <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl"><EditableText id="components-about-VikramProfile-3">{"Vikram Shah"}</EditableText></h2>
          <p className="mt-3 font-sans text-sm text-cream/70"><EditableText id="components-about-VikramProfile-4">{"Founding Partner"}</EditableText></p>

          <p className="mt-8 font-sans text-base leading-8 text-cream/80">
            <EditableText id="components-about-VikramProfile-intro" dynamic>{VIKRAM_INTRO}</EditableText>
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2">
            <EditableLink contentId="components-about-VikramProfile-10"
              href={`mailto:${VIKRAM_EMAIL}`}
              className="inline-flex min-h-11 items-center gap-2 font-sans text-sm text-cream/80 underline-offset-4 outline-offset-4 hover:text-cream hover:underline focus-visible:outline-2 focus-visible:outline-cream"
            >
              <Mail aria-hidden className="h-4 w-4" strokeWidth={1.5} /><EditableText id="components-about-VikramProfile-11">{"Email Vikram"}</EditableText></EditableLink>
            <EditableLink contentId="components-about-VikramProfile-12"
              href={VIKRAM_LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 font-sans text-sm text-cream/80 underline-offset-4 outline-offset-4 hover:text-cream hover:underline focus-visible:outline-2 focus-visible:outline-cream"
            ><EditableText id="components-about-VikramProfile-13">{"LinkedIn"}</EditableText><ArrowUpRight aria-hidden className="h-4 w-4" strokeWidth={1.5} />
            </EditableLink>
          </div>

          <details className="group mt-6">
            <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-3 font-sans text-sm font-medium text-cream underline-offset-4 outline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-cream [&::-webkit-details-marker]:hidden">
              <Plus aria-hidden className="h-4 w-4 shrink-0 group-open:hidden" strokeWidth={1.5} />
              <Minus aria-hidden className="hidden h-4 w-4 shrink-0 group-open:block" strokeWidth={1.5} />
              <span className="group-open:hidden"><EditableText id="components-about-VikramProfile-read-bio">{"Read full biography"}</EditableText></span>
              <span className="hidden group-open:inline"><EditableText id="components-about-VikramProfile-close-bio">{"Close biography"}</EditableText></span>
            </summary>
            <div className="mt-6 flex flex-col gap-6">
              {biography.map((paragraph) => (
                <p key={paragraph} className="font-sans text-base leading-8 text-cream/80">
                  <EditableText id="components-about-VikramProfile-5" dynamic>{paragraph}</EditableText>
                </p>
              ))}
            </div>
          </details>
        </div>
      </StaggerItem>
    </Section>
  );
}
