import { BulletItem } from "@/components/blog/BulletItem";
import {
  tropicalFeverAgentGroups,
  tropicalFeverAgentsHeading,
  tropicalFeverClinicalHeading,
  tropicalFeverClinicalSections,
  tropicalFeverConclusion,
  tropicalFeverConclusionHeading,
  tropicalFeverExcerpt,
  tropicalFeverIntroduction,
  tropicalFeverPatients,
  tropicalFeverPatientsHeading,
  tropicalFeverPatientsIntroduction,
  tropicalFeverSamples,
  tropicalFeverSamplesHeading,
  tropicalFeverSamplesIntroduction,
  tropicalFeverSamplesNote,
} from "@/data/tropicalFeverArticle";

const sectionHeading = "mb-5 text-2xl font-bold tracking-tight text-foreground sm:text-[1.75rem] sm:leading-tight";
const agentListRules = ["border-sky-500", "border-teal-500", "border-slate-500"];

export function TropicalFeverContent() {
  return (
    <div data-tropical-fever-content className="mx-auto max-w-4xl space-y-9 text-lg leading-relaxed text-gray-700 [overflow-wrap:anywhere] md:space-y-10">
      <div>
        <p className="mb-4 text-xl font-semibold leading-relaxed text-teal-900">{tropicalFeverExcerpt}</p>
        <div className="space-y-3">
          {tropicalFeverIntroduction.map((text, index) => (
            <p key={text} className={index === 1
              ? "border-y border-teal-200 py-3 font-medium text-teal-950"
              : undefined}
            >
              {text}
            </p>
          ))}
        </div>
      </div>

      <section>
        <h2 className={sectionHeading}>{tropicalFeverAgentsHeading}</h2>
        <div className="space-y-7">
          {tropicalFeverAgentGroups.map(({ heading, items, paragraphs }, index) => (
            <section key={heading} className={`border-t-2 pt-4 ${agentListRules[index]}`}>
              <h3 className="mb-3 text-lg font-bold text-teal-900">{heading}</h3>
              <ul role="list" className="grid gap-x-8 gap-y-1.5 border-b border-gray-200 pb-3 text-base font-medium text-teal-950 sm:grid-cols-2 sm:text-lg">
                {items.map((item) => <BulletItem key={item} text={item} />)}
              </ul>
              <div className="mt-4 space-y-3">
                {paragraphs.map((text) => <p key={text}>{text}</p>)}
              </div>
            </section>
          ))}
        </div>
      </section>

      <section className="border-t border-gray-200 pt-6">
        <h2 className={sectionHeading}>{tropicalFeverClinicalHeading}</h2>
        <div className="divide-y divide-gray-200">
          {tropicalFeverClinicalSections.map(({ heading, text }, index) => (
            <section
              key={heading}
              className={index === 2 || index === 3
                ? "bg-teal-50/60 px-4 py-3"
                : "px-4 py-3"}
            >
              <h3 className="mb-1 font-semibold text-teal-900">{heading}</h3>
              <p>{text}</p>
            </section>
          ))}
        </div>
      </section>

      <section className="border-t border-gray-200 pt-6">
        <h2 className={sectionHeading}>{tropicalFeverPatientsHeading}</h2>
        <p className="mb-4">{tropicalFeverPatientsIntroduction}</p>
        <ul role="list" className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
          {tropicalFeverPatients.map((item) => <BulletItem key={item} text={item} />)}
        </ul>
      </section>

      <section className="border-y border-teal-200 py-5">
        <h2 className={sectionHeading}>{tropicalFeverSamplesHeading}</h2>
        <p>{tropicalFeverSamplesIntroduction}</p>
        <ul role="list" className="my-4 grid gap-px overflow-hidden bg-teal-100 sm:grid-cols-2 lg:grid-cols-4">
          {tropicalFeverSamples.map((item) => (
            <li key={item} className="bg-teal-50 px-4 py-3 font-medium text-teal-950">{item.replace(/^-\s*/, "")}</li>
          ))}
        </ul>
        <p>{tropicalFeverSamplesNote}</p>
      </section>

      <section className="border-t border-gray-200 pt-6">
        <h2 className={sectionHeading}>{tropicalFeverConclusionHeading}</h2>
        <div className="space-y-3">
          {tropicalFeverConclusion.map((text) => <p key={text}>{text}</p>)}
        </div>
      </section>
    </div>
  );
}
