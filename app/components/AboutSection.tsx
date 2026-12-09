import { aboutOverview } from "@/app/data/aboutAndSpeakers";
import { Card } from "./ui/card";

const keyFocusAreas = [
  {
    number: "01",
    title: "Biopsychosocial and Spiritual Integration & Measurable Outcomes",
    description: "Integrating holistic care approaches with measurable clinical and patient-reported outcomes.",
  },
  {
    number: "02",
    title: "Embedding Interventions into Clinical Pathways",
    description: "Bringing holistic interventions into routine clinical care.",
  },
  {
    number: "03",
    title: 'Training the "New Workforce"',
    description: "Building future-ready professionals in integrative care.",
  },
] as const;

export function AboutSection() {
  const { heading, paragraphs, welcome } = aboutOverview;

  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-24 border-y border-slate-200 bg-[#FFFFFF] py-16 md:py-20">
      <div className="site-container">
        <header className="mx-auto mt-0 mb-8 max-w-3xl pt-0 text-center sm:mb-10">
          <h2 id="about-heading" className="mt-0 pt-0 font-display text-[28px] leading-[34px] font-bold text-[#2664a8] sm:text-[36px] sm:leading-[40px]">
            {heading}
          </h2>
          <div className="mt-4 space-y-3 font-sans text-[16px] font-normal leading-[26px] text-[#000000]">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </header>

        {/* Welcome Message from the Organizing Committee */}
        <Card className="mx-auto max-w-4xl border border-slate-200 bg-[#FFFFFF] p-5 shadow-none sm:p-8">
          <h3 className="font-display text-[20px] leading-[28px] font-bold text-[#2664a8] sm:text-[24px] sm:leading-[32px]">
            {welcome.heading}
          </h3>
          <figure className="mt-4 space-y-3">
            <blockquote className="space-y-3 font-sans text-[16px] font-normal leading-[26px] text-[#000000]">
              {welcome.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </blockquote>
            <figcaption className="border-t border-[#E2E8F0] pt-3 font-sans text-sm leading-relaxed font-semibold text-[#195578]">
              {welcome.attribution}
            </figcaption>
          </figure>
        </Card>

        {/* Key Focus Areas */}
        <section aria-labelledby="key-focus-heading" className="mt-12">
          <h3 id="key-focus-heading" className="mb-5 text-center font-display text-[24px] leading-[32px] font-bold text-[#2664a8]">
            Key Focus Areas
          </h3>
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {keyFocusAreas.map(({ number, title, description }) => (
              <li key={number} className="min-w-0">
                <Card className="flex h-full flex-col gap-3 rounded-2xl border border-slate-200 border-t-4 border-t-[#2664a8] bg-[#EEF2F7] p-5 shadow-none sm:p-6">
                  <h4 className="font-display text-lg leading-snug font-bold text-[#2664a8]">
                    {title}
                  </h4>
                  <p className="font-sans text-sm leading-relaxed text-slate-700">
                    {description}
                  </p>
                </Card>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
