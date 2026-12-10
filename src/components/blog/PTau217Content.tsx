import {
  pTau217Benefits,
  pTau217BenefitsHeading,
  pTau217Development,
  pTau217DevelopmentHeading,
  pTau217Excerpt,
  pTau217IntroductionFollowup,
  pTau217Outcomes,
  pTau217OutcomesIntroduction,
  pTau217Patients,
  pTau217PatientsFollowup,
  pTau217PatientsHeading,
  pTau217PatientsIntroduction,
} from "@/data/pTau217Article";

const sectionHeading = "mb-5 text-2xl font-bold tracking-tight text-foreground sm:text-[1.75rem] sm:leading-tight";

export function PTau217Content() {
  return (
    <div data-ptau217-content className="mx-auto max-w-4xl space-y-9 text-lg leading-relaxed text-gray-700 [overflow-wrap:anywhere] sm:space-y-9">
      <div className="space-y-3">
        <p className="text-xl font-semibold leading-relaxed text-teal-900">{pTau217Excerpt}</p>
        <p>{pTau217IntroductionFollowup}</p>
      </div>

      <section className="border-t border-gray-200 pt-6">
        <h2 className={sectionHeading}>{pTau217PatientsHeading}</h2>
        <p className="font-medium text-teal-900">{pTau217PatientsIntroduction}</p>
        <ul className="my-3 list-disc space-y-2.5 pl-5 marker:text-teal-700">
          {pTau217Patients.map((text) => <li key={text} className="pl-1">{text}</li>)}
        </ul>
        <p>{pTau217PatientsFollowup}</p>
      </section>

      <section>
        <h2 className={sectionHeading}>{pTau217BenefitsHeading}</h2>
        <ul role="list" className="divide-y divide-teal-100 border-y border-teal-100">
          {pTau217Benefits.map((text) => (
            <li key={text} className="flex items-baseline gap-2.5 py-3">
              <span className="shrink-0 text-base text-teal-700 [font-variant-emoji:text]">{text.slice(0, 2)}</span>
              <span>{text.slice(2)}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-gray-200 pt-6">
        <h2 className={sectionHeading}>{pTau217DevelopmentHeading}</h2>
        <div className="space-y-3 border-l-2 border-teal-200 pl-4 sm:pl-5">
          {pTau217Development.map((text) => <p key={text}>{text}</p>)}
        </div>
        <p className="mb-3 mt-5 font-semibold text-teal-900">{pTau217OutcomesIntroduction}</p>
        <ul role="list" className="grid gap-0 border-y border-gray-200 sm:grid-cols-3 sm:divide-x sm:divide-gray-200">
          {pTau217Outcomes.map((text) => <li key={text} className="border-b border-gray-200 py-3 last:border-b-0 sm:border-b-0 sm:px-3">{text}</li>)}
        </ul>
      </section>
    </div>
  );
}
