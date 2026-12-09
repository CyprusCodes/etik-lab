import { BulletItem } from "@/components/blog/BulletItem";
import {
  respiratoryAgentGroups,
  respiratoryAgentsHeading,
  respiratoryClinicalHeading,
  respiratoryClinicalSections,
  respiratoryPanelConclusion,
  respiratoryPanelIntroduction,
  respiratoryPanelIntroductionHeading,
  respiratoryPatients,
  respiratoryPatientsHeading,
  respiratorySampleNote,
  respiratorySamples,
  respiratorySamplesHeading,
} from "@/data/respiratoryPanelArticle";

function SourceList({ items, columns = true }: { items: string[]; columns?: boolean }) {
  return (
    <ul role="list" className={`grid gap-x-6 gap-y-2 ${columns ? "sm:grid-cols-2" : ""}`}>
      {items.map((item) => <BulletItem key={item} text={item} />)}
    </ul>
  );
}

const sectionHeading = "mb-5 text-2xl font-bold tracking-tight text-foreground sm:text-[1.75rem] sm:leading-tight";

export function RespiratoryPanelContent() {
  return (
    <div data-respiratory-panel-content className="mx-auto max-w-4xl space-y-9 text-lg leading-relaxed text-gray-700 [overflow-wrap:anywhere] md:space-y-10">
      <section>
        <h2 className={sectionHeading}>{respiratoryPanelIntroductionHeading}</h2>
        <div className="space-y-3">
          {respiratoryPanelIntroduction.map((paragraph, index) => (
            <p key={paragraph} className={index === 0 ? "text-xl font-semibold leading-relaxed text-teal-900" : undefined}>
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section>
        <h2 className={sectionHeading}>{respiratoryAgentsHeading}</h2>
        <div className="grid gap-5 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          {respiratoryAgentGroups.map(({ heading, items }, index) => (
            <section key={heading} className="min-w-0">
              <h3 className={`mb-3 border-t-2 px-3 py-2 text-lg font-semibold text-teal-950 ${index === 0 ? "border-teal-600 bg-teal-50" : "border-sky-600 bg-sky-50"}`}>
                {heading}
              </h3>
              <div className="px-3">
                <SourceList items={items} columns={index === 0} />
              </div>
            </section>
          ))}
        </div>
      </section>

      <section className="border-t border-gray-200 pt-6 sm:pt-8">
        <h2 className={sectionHeading}>{respiratoryClinicalHeading}</h2>
        <div className="divide-y divide-gray-200">
          {respiratoryClinicalSections.map(({ heading, paragraphs }) => (
            <section key={heading} className="space-y-2 py-4 first:pt-0 last:pb-0">
              <h3 className="font-semibold text-teal-900">{heading}</h3>
              {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
        </div>
      </section>

      <section className="border-t border-gray-200 pt-6 sm:pt-8">
        <h2 className={sectionHeading}>{respiratoryPatientsHeading}</h2>
        <SourceList items={respiratoryPatients} />
      </section>

      <section className="border-y border-teal-200 bg-teal-50/50 px-4 py-5 sm:px-6">
        <h2 className={sectionHeading}>{respiratorySamplesHeading}</h2>
        <SourceList items={respiratorySamples} />
        <p className="mt-4 border-t border-teal-100 pt-3">{respiratorySampleNote}</p>
      </section>

      <p>{respiratoryPanelConclusion}</p>
    </div>
  );
}
