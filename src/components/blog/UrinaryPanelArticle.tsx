import type { BlogSection } from "@/data/blogPosts";

function ArticleLine({ text, compareSpeed = false }: { text: string; compareSpeed?: boolean }) {
  const labelEnd = text.indexOf(":") + 1;
  const detail = text.slice(labelEnd);
  const sentenceEnd = detail.indexOf(".") + 1;

  return (
    <>
      {labelEnd > 0 && <strong className="font-semibold text-teal-900">{text.slice(0, labelEnd)}</strong>}
      {compareSpeed ? (
        <span className="grid gap-2 sm:grid-cols-2 sm:gap-4">
          <span className="rounded-md bg-teal-50 px-3 py-2">{detail.slice(0, sentenceEnd)}</span>
          <span className="rounded-md bg-slate-100 px-3 py-2">{detail.slice(sentenceEnd)}</span>
        </span>
      ) : <span>{detail}</span>}
    </>
  );
}

export function UrinaryPanelArticle({ sections }: { sections: BlogSection[] }) {
  return (
    <div className="mx-auto max-w-4xl space-y-9 text-lg leading-relaxed text-gray-700 [overflow-wrap:anywhere] md:space-y-10">
      {sections.map((section, index) => {
        const isIntroduction = index === 0;
        const isPathogenList = index === 1;
        const isClinicalContext = index === 2;
        const isPatientList = index === 3;
        const isComparison = index === 4;
        const paragraphs = section.blocks?.flatMap((block) =>
          block.type === "paragraph" ? [block.text] : [],
        ) ?? [];

        return (
          <section
            key={section.heading}
            className={isIntroduction ? undefined : "border-t border-gray-200 pt-6 sm:pt-8"}
          >
            <h2 className="mb-5 text-2xl font-bold tracking-tight text-foreground sm:text-[1.75rem] sm:leading-tight">
              {section.heading}
            </h2>

            {isPathogenList || isPatientList ? (
              <ul className={isPathogenList
                ? "divide-y divide-gray-200 border-y border-gray-200"
                : "grid list-disc gap-x-9 gap-y-2 pl-5 marker:text-teal-700 sm:grid-cols-2"}
              >
                {paragraphs.map((text) => (
                  <li key={text} className={isPathogenList ? "py-3" : "pl-1"}>
                    <p>{isPathogenList ? <ArticleLine text={text} /> : text}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className={isComparison
                ? "divide-y divide-teal-100 border-y border-teal-100"
                : "space-y-3"}
              >
                {paragraphs.map((text, paragraphIndex) => (
                  <p
                    key={text}
                    className={isComparison
                      ? "grid gap-2 py-3 sm:grid-cols-[8rem_minmax(0,1fr)] sm:items-baseline sm:gap-4"
                      : isClinicalContext && paragraphIndex === 1
                        ? "font-semibold tabular-nums text-teal-900"
                        : isIntroduction ? "text-xl text-teal-950" : undefined}
                  >
                    {isComparison ? <ArticleLine text={text} compareSpeed={paragraphIndex === 0} /> : text}
                  </p>
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
