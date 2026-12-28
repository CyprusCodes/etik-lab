import { Bug, Check, Microscope } from "lucide-react";
import {
  respiratoryAgentGroups,
  respiratoryAgentsHeading,
  respiratoryClinicalHeading,
  respiratoryClinicalSections,
  respiratoryPanelIntroduction,
  respiratoryPanelIntroductionHeading,
  respiratoryPatients,
  respiratoryPatientsHeading,
} from "@/data/respiratoryPanelArticle";

// Veri metni olduğu gibi kalır; yalnızca baştaki "- " gizlenir ve parantez içindeki ad etiket olarak gösterilir.
const stripDash = (text: string) => text.replace(/^-\s*/, "");

function splitAgent(text: string) {
  const clean = stripDash(text);
  const match = clean.match(/^(.*?)\s*\(([^()]*)\)$/);
  return match ? { name: match[1], note: match[2] } : { name: clean, note: "" };
}

function splitNumbered(heading: string) {
  const match = heading.match(/^(\d+)\.\s*(.*)$/);
  return match ? { number: match[1], title: match[2] } : { number: "", title: heading };
}

const sectionHeading = "text-2xl font-bold tracking-tight text-foreground sm:text-[1.75rem] sm:leading-tight";

const groupStyles = [
  {
    card: "border-teal-200 bg-gradient-to-b from-teal-50/80 to-white",
    badge: "bg-teal-600 text-white",
    icon: "bg-teal-100 text-teal-700",
    note: "bg-teal-100 text-teal-800",
    Icon: Microscope,
  },
  {
    card: "border-sky-200 bg-gradient-to-b from-sky-50/80 to-white",
    badge: "bg-sky-600 text-white",
    icon: "bg-sky-100 text-sky-700",
    note: "bg-sky-100 text-sky-800",
    Icon: Bug,
  },
];

export function RespiratoryPanelContent() {
  const [lead, ...introParagraphs] = respiratoryPanelIntroduction;

  return (
    <div data-respiratory-panel-content className="mx-auto max-w-4xl space-y-12 text-lg leading-relaxed text-gray-700 [overflow-wrap:anywhere] md:space-y-14">
      <section className="space-y-5">
        <h2 className={sectionHeading}>{respiratoryPanelIntroductionHeading}</h2>
        <p className="rounded-2xl border-l-4 border-teal-500 bg-teal-50/70 px-5 py-4 text-xl font-semibold leading-relaxed text-teal-900 sm:px-6">
          {lead}
        </p>
        <div className="space-y-4">
          {introParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className={sectionHeading}>{respiratoryAgentsHeading}</h2>
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
          {respiratoryAgentGroups.map(({ heading, items }, index) => {
            const style = groupStyles[index % groupStyles.length];
            return (
              <section key={heading} className={`min-w-0 rounded-2xl border p-5 shadow-sm sm:p-6 ${style.card}`}>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${style.icon}`} aria-hidden="true">
                      <style.Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-xl font-bold text-foreground">{heading}</h3>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-sm font-bold tabular-nums ${style.badge}`}>{items.length}</span>
                </div>
                <ul role="list" className={`grid gap-2 ${index === 0 ? "sm:grid-cols-2" : ""}`}>
                  {items.map((item) => {
                    const { name, note } = splitAgent(item);
                    return (
                      <li key={item} className="flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg bg-white/80 px-3 py-2 text-base text-gray-800 ring-1 ring-gray-100">
                        <span className="font-medium">{name}</span>
                        {note && <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${style.note}`}>({note})</span>}
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className={sectionHeading}>{respiratoryClinicalHeading}</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {respiratoryClinicalSections.map(({ heading, paragraphs }, index) => {
            const { number, title } = splitNumbered(heading);
            const isLast = index === respiratoryClinicalSections.length - 1;
            return (
              <section
                key={heading}
                className={`flex gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6 ${isLast && respiratoryClinicalSections.length % 2 === 1 ? "md:col-span-2" : ""}`}
              >
                {number && (
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-600 font-heading text-lg font-bold text-white" aria-hidden="true">
                    {number}
                  </span>
                )}
                <div className="min-w-0 space-y-2">
                  <h3 className="text-lg font-bold leading-snug text-teal-950">
                    {number && <span className="sr-only">{number}. </span>}
                    {title}
                  </h3>
                  {paragraphs.map((paragraph) => <p key={paragraph} className="text-base leading-relaxed sm:text-[1.0625rem]">{paragraph}</p>)}
                </div>
              </section>
            );
          })}
        </div>
      </section>

      <section className="space-y-6 rounded-3xl bg-gradient-to-br from-teal-50 to-sky-50 p-5 sm:p-8">
        <h2 className={sectionHeading}>{respiratoryPatientsHeading}</h2>
        <ul role="list" className="grid gap-3 sm:grid-cols-2">
          {respiratoryPatients.map((item) => (
            <li key={item} className="flex items-start gap-3 rounded-xl bg-white px-4 py-3 text-base text-gray-800 shadow-sm sm:text-[1.0625rem]">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-600 text-white" aria-hidden="true">
                <Check className="h-4 w-4" strokeWidth={3} />
              </span>
              <span>{stripDash(item)}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
