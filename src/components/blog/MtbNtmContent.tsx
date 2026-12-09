import { BulletItem } from "@/components/blog/BulletItem";
import {
  mtbNtmClinicalHeading,
  mtbNtmClinicalSections,
  mtbNtmDiagnosis,
  mtbNtmDiagnosisHeading,
  mtbNtmExcerpt,
  mtbNtmIntroduction,
  mtbNtmKitDescription,
  mtbNtmKitHeading,
  mtbNtmOrganisms,
  mtbNtmOrganismsHeading,
  mtbNtmPatients,
  mtbNtmPatientsHeading,
  mtbNtmSamples,
  mtbNtmSamplesHeading,
  mtbNtmSamplesIntroduction,
  mtbNtmSamplesNote,
} from "@/data/mtbNtmArticle";

const headingClass = "mb-5 text-2xl font-bold tracking-tight text-foreground sm:text-[1.75rem] sm:leading-tight";

export function MtbNtmContent() {
  return (
    <div data-mtb-ntm-content className="mx-auto max-w-4xl space-y-9 text-lg leading-relaxed text-gray-700 [overflow-wrap:anywhere] md:space-y-10">
      <div>
        <p className="mb-4 text-xl font-semibold leading-relaxed text-teal-900">{mtbNtmExcerpt}</p>
        <div className="space-y-3">
          {mtbNtmIntroduction.map((text) => <p key={text}>{text}</p>)}
        </div>
      </div>

      <section>
        <h2 className={headingClass}>{mtbNtmKitHeading}</h2>
        <div className="space-y-3">
          {mtbNtmKitDescription.map((text) => <p key={text}>{text}</p>)}
        </div>
      </section>

      <section>
        <h2 className={headingClass}>{mtbNtmOrganismsHeading}</h2>
        <div className="grid gap-px overflow-hidden rounded-lg border border-gray-200 bg-gray-200">
          {mtbNtmOrganisms.map(({ heading, paragraphs }) => (
            <section key={heading} className="grid grid-cols-1 bg-white md:grid-cols-[15rem_minmax(0,1fr)]">
              <h3 className="border-b border-teal-100 bg-teal-50 px-4 py-3 font-bold text-teal-950 sm:px-5 md:border-b-0 md:border-r md:py-4">
                {heading}
              </h3>
              <div className="space-y-3 px-4 py-4 sm:px-5">
                {paragraphs.map((text) => <p key={text}>{text}</p>)}
              </div>
            </section>
          ))}
        </div>
      </section>

      <section>
        <h2 className={headingClass}>{mtbNtmClinicalHeading}</h2>
        <div className="divide-y divide-gray-200 border-y border-gray-200">
          {mtbNtmClinicalSections.map(({ heading, paragraphs }, index) => (
            <section key={heading} className={`grid gap-2 px-3 py-3 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-6 ${index === 0 ? "bg-teal-50/60" : ""}`}>
              <h3 className="font-semibold text-teal-900">{heading}</h3>
              <div className="space-y-2">
                {paragraphs.map((text) => <p key={text}>{text}</p>)}
              </div>
            </section>
          ))}
        </div>
      </section>

      <section>
        <h2 className={headingClass}>{mtbNtmPatientsHeading}</h2>
        <ul role="list" className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
          {mtbNtmPatients.map((text) => <BulletItem key={text} text={text} />)}
        </ul>
      </section>

      <section className="border-y border-gray-200 py-5">
        <h2 className={headingClass}>{mtbNtmSamplesHeading}</h2>
        <p>{mtbNtmSamplesIntroduction}</p>
        <div className="my-4 grid gap-4 border-y border-teal-100 py-4 sm:grid-cols-2 sm:gap-6">
          {mtbNtmSamples.map((text) => {
            const labelEnd = text.indexOf(":") + 1;

            return (
              <p key={text}>
                <strong className="font-semibold text-teal-900">{text.slice(0, labelEnd)}</strong>
                {text.slice(labelEnd)}
              </p>
            );
          })}
        </div>
        <p>{mtbNtmSamplesNote}</p>
      </section>

      <section>
        <h2 className={headingClass}>{mtbNtmDiagnosisHeading}</h2>
        <div className="space-y-3">
          {mtbNtmDiagnosis.map((text) => <p key={text}>{text}</p>)}
        </div>
      </section>
    </div>
  );
}
