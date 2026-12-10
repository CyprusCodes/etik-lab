import { BulletItem } from "@/components/blog/BulletItem";
import {
  gastroenteritisAgentGroups,
  gastroenteritisAgentsHeading,
  gastroenteritisClinicalHeading,
  gastroenteritisClinicalSections,
  gastroenteritisDiagnosis,
  gastroenteritisDiagnosisHeading,
  gastroenteritisExcerpt,
  gastroenteritisIntroduction,
  gastroenteritisPatients,
  gastroenteritisPatientsHeading,
  gastroenteritisSamples,
  gastroenteritisSamplesHeading,
  gastroenteritisSamplesIntroduction,
} from "@/data/gastroenteritisArticle";

const sectionHeading = "mb-5 text-2xl font-bold tracking-tight text-foreground sm:text-[1.75rem] sm:leading-tight";
const agentGroups = ["viral-etkenler", "gram-pozitif-bakteriler", "gram-negatif-bakteriler", "paraziter-etkenler"];

export function GastroenteritisContent() {
  return (
    <div data-gastroenteritis-content className="mx-auto max-w-4xl space-y-9 text-lg leading-relaxed text-gray-700 [overflow-wrap:anywhere] md:space-y-10">
      <div>
        <p className="mb-4 text-xl font-semibold leading-relaxed text-teal-900">{gastroenteritisExcerpt}</p>
        <div className="space-y-3">
          {gastroenteritisIntroduction.map((text) => <p key={text}>{text}</p>)}
        </div>
      </div>

      <section>
        <h2 className={sectionHeading}>{gastroenteritisAgentsHeading}</h2>
        <div className="divide-y divide-gray-200 border-y border-gray-200">
          {gastroenteritisAgentGroups.map(({ heading, items, paragraphs }, index) => (
            <section key={heading} id={agentGroups[index]} className="grid scroll-mt-24 gap-3 py-5 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-7">
              <h3 className="border-l-2 border-teal-300 pl-3 text-lg font-bold text-teal-950 lg:sticky lg:top-24 lg:self-start">
                <a href={`/blog/gastrointestinal-enfeksiyonlar-paneli#${agentGroups[index]}`} className="rounded-sm underline-offset-4 hover:underline focus-visible:underline">{heading}</a>
              </h3>
              <div className="space-y-4">
                <ul role="list" className="grid gap-x-6 gap-y-1.5 rounded-md bg-slate-100 px-3 py-3 text-base text-teal-950 sm:grid-cols-2 sm:text-lg">
                  {items.map((item) => <BulletItem key={item} text={item} />)}
                </ul>
                <div className="space-y-3">
                  {paragraphs.map((text) => <p key={text}>{text}</p>)}
                </div>
              </div>
            </section>
          ))}
        </div>
      </section>

      <section>
        <h2 className={sectionHeading}>{gastroenteritisClinicalHeading}</h2>
        <div className="grid gap-x-8 gap-y-5 md:grid-cols-2">
          {gastroenteritisClinicalSections.map(({ heading, text }) => (
            <section key={heading} className="space-y-2 border-t border-gray-200 pt-4">
              <h3 className="font-semibold text-teal-900">{heading}</h3>
              <p>{text}</p>
            </section>
          ))}
        </div>
      </section>

      <section>
        <h2 className={sectionHeading}>{gastroenteritisPatientsHeading}</h2>
        <ul role="list" className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
          {gastroenteritisPatients.map((item) => <BulletItem key={item} text={item} />)}
        </ul>
      </section>

      <section className="border-y border-teal-200">
        <div className="bg-teal-50/60 px-4 py-4 sm:px-6">
          <h2 className={sectionHeading}>{gastroenteritisSamplesHeading}</h2>
          <p>{gastroenteritisSamplesIntroduction}</p>
        </div>
        <div className="grid divide-y divide-teal-100 border-t border-teal-100 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          {gastroenteritisSamples.map((text) => {
            const labelEnd = text.indexOf(":") + 1;
            return (
              <p key={text} className="px-4 py-4 sm:px-6">
                <strong className="font-semibold text-teal-900">{text.slice(0, labelEnd)}</strong>
                {text.slice(labelEnd)}
              </p>
            );
          })}
        </div>
      </section>

      <section className="border-t border-gray-200 pt-6">
        <h2 className={sectionHeading}>{gastroenteritisDiagnosisHeading}</h2>
        <div className="space-y-3">
          {gastroenteritisDiagnosis.map((text) => <p key={text}>{text}</p>)}
        </div>
      </section>
    </div>
  );
}
