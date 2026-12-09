import { hpvPanelSections } from "@/data/hpvPanelArticle";

export function HpvPanelContent() {
  return (
    <div data-hpv-panel-content className="mx-auto max-w-4xl space-y-9 text-lg leading-relaxed text-gray-700 [overflow-wrap:anywhere] md:space-y-10">
      {hpvPanelSections.map(({ heading, blocks }, index) => {
        const isIntroduction = index === 0;
        const isSampleSection = index === hpvPanelSections.length - 1;

        return (
          <section
            key={heading}
            className={isIntroduction ? undefined : "border-t border-gray-200 pt-6 sm:pt-8"}
          >
            <h2 className="mb-5 text-2xl font-bold tracking-tight text-foreground sm:text-[1.75rem] sm:leading-tight">
              {heading}
            </h2>
            <div className="space-y-3">
              {blocks.map((block, blockIndex) => {
                switch (block.type) {
                  case "paragraph":
                    return (
                      <p key={blockIndex} className={isIntroduction && blockIndex === 0
                        ? "text-xl font-semibold leading-relaxed text-teal-900"
                        : undefined}
                      >
                        {block.text}
                      </p>
                    );
                  case "subheading":
                    return <h3 key={blockIndex} className="font-semibold text-teal-900">{block.text}</h3>;
                  case "list":
                    return (
                      <ul key={blockIndex} role="list" className={isSampleSection
                        ? "grid divide-y divide-gray-200 border-y border-gray-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
                        : "space-y-2"}
                      >
                        {block.items.map((item) => (
                          <li key={item} className={isSampleSection
                            ? "py-3 font-medium text-teal-950 sm:px-3"
                            : "relative pl-5 before:absolute before:left-0.5 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-teal-500"}
                          >
                            {item.replace(/^-\s*/, "")}
                          </li>
                        ))}
                      </ul>
                    );
                  case "genotypes":
                    return (
                      <div key={blockIndex} className="divide-y divide-gray-200 border-y border-gray-200">
                        {block.groups.map((group, groupIndex) => (
                          <div key={group.heading} className={groupIndex === 0
                            ? "bg-teal-50/60 px-3 py-4 sm:px-5"
                            : "px-3 py-4 sm:px-5"}
                          >
                            <h3 className="mb-3 font-semibold text-teal-900">{group.heading}</h3>
                            <p className="grid grid-cols-4 gap-x-1 gap-y-2 text-center text-base tabular-nums sm:grid-cols-7 sm:text-lg">
                              {group.text.split(/(?<=,)/).map((genotype) => (
                                <span key={genotype} className="border-b border-teal-100 py-1.5 font-medium text-teal-950">
                                  {genotype}
                                </span>
                              ))}
                            </p>
                          </div>
                        ))}
                      </div>
                    );
                }
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
