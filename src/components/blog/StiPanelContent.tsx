import { BulletItem } from "@/components/blog/BulletItem";
import { stiPanelSections, type StiBlock } from "@/data/stiPanelArticle";

function renderBlock(block: StiBlock) {
  switch (block.type) {
    case "heading": {
      const Heading = block.level === 3 ? "h3" : "h4";
      return <Heading className="font-semibold text-teal-950">{block.text}</Heading>;
    }
    case "paragraph":
      return <p>{block.text}</p>;
    case "note":
      return <p className="border-l-2 border-teal-200 pl-4 text-teal-950">{block.text}</p>;
    case "list":
      return (
        <ul role="list" className="space-y-2">
          {block.items.map((item) => (
            <BulletItem key={item} text={item} />
          ))}
        </ul>
      );
    case "table": {
      const [header, ...rows] = block.rows;
      return (
        <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
          <table className="w-full table-fixed text-left text-base leading-relaxed [overflow-wrap:anywhere] sm:text-lg">
            <colgroup><col className="w-[43%]" /><col /></colgroup>
            <thead className="border-b border-teal-200 bg-teal-50 text-teal-950">
              <tr>
                {header.split("|").map((cell, index) => (
                  <th key={index} scope="col" className="px-2.5 py-3 text-left sm:px-5">
                    {cell}{index === 0 && <span hidden>|</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {rows.map((row) => {
                const [patient, reason] = row.split("|");
                return (
                  <tr key={row} className="align-top even:bg-slate-50">
                    <th scope="row" className="px-2.5 py-3 font-semibold text-teal-950 sm:px-5">
                      {patient}<span hidden>|</span>
                    </th>
                    <td className="border-l border-gray-100 px-2.5 py-3 sm:px-5">{reason}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      );
    }
  }
}

function renderBlocks(blocks: StiBlock[]) {
  return blocks.map((block, index) => <div key={index}>{renderBlock(block)}</div>);
}

function groupBySubheading(blocks: StiBlock[]) {
  const groups: StiBlock[][] = [];
  for (const block of blocks) {
    if (block.type === "heading" && block.level === 3) groups.push([]);
    groups[groups.length - 1].push(block);
  }
  return groups;
}

export function StiPanelContent() {
  return (
    <div data-sti-panel-content className="mx-auto max-w-4xl space-y-9 text-lg leading-relaxed text-gray-700 [overflow-wrap:anywhere] md:space-y-10">
      {stiPanelSections.map(({ heading, blocks }, index) => (
        <section
          key={heading}
          className={index === 0
            ? undefined
            : "border-t border-gray-200 pt-6 sm:pt-8"}
        >
          <h2 className="mb-5 text-2xl font-bold tracking-tight text-foreground sm:text-[1.75rem] sm:leading-tight">{heading}</h2>
          {index === 1 ? (
            <div className="divide-y divide-gray-200 border-y border-gray-200">
              {groupBySubheading(blocks).map((group, groupIndex) => (
                <section
                  key={groupIndex}
                  className="space-y-2 py-5 [&_h3]:mb-3 [&_h3]:bg-teal-50 [&_h3]:px-3 [&_h3]:py-2 [&_h3]:text-lg [&_h4]:mt-4"
                >
                  {renderBlocks(group)}
                </section>
              ))}
            </div>
          ) : index === 4 ? (
            <div className="space-y-4">
              {renderBlock(blocks[0])}
              <div className="grid gap-px overflow-hidden rounded-lg border border-gray-200 bg-gray-200 sm:grid-cols-2">
                {groupBySubheading(blocks.slice(1, -1)).map((group, groupIndex) => (
                  <section key={groupIndex} className="space-y-2 bg-white p-4 first:bg-teal-50/60 sm:p-5 sm:[&:nth-child(2)]:bg-teal-50/60 [&_h3]:border-b [&_h3]:border-teal-100 [&_h3]:pb-2">
                    {renderBlocks(group)}
                  </section>
                ))}
              </div>
              {renderBlock(blocks[blocks.length - 1])}
            </div>
          ) : (
            <div className="space-y-3 [&_h3]:mt-5">{renderBlocks(blocks)}</div>
          )}
        </section>
      ))}
    </div>
  );
}
