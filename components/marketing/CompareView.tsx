import { FeaturePage, FeatureSection } from "@/components/marketing/FeaturePage";
import * as I from "@/components/marketing/landing-icons";
import type { CompareEntry } from "@/lib/marketing/compare";
import { PLANS, PRICE_NOTE } from "@/lib/plans";

/** "2026-11-24" to "24 November 2026". */
export const longDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const productJsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "OpsAgent",
  description: "A read-only ops agent for AWS: nightly checks, a morning briefing and an MCP server, for a flat price per cloud account.",
  url: "https://opsagent.dev",
  image: "https://opsagent.dev/opengraph-image.png",
  brand: { "@type": "Brand", name: "OpsAgent" },
  offers: PLANS.map((p) => ({
    "@type": "Offer",
    name: p.name,
    price: p.price.replace("$", ""),
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    url: "https://opsagent.dev/pricing",
  })),
};

/**
 * Page-level structured data: the page itself with its sourced-on date, and the breadcrumb.
 * Kept separate from the Product block so the product markup stays identical on every page.
 */
const pageJsonLd = (entry: CompareEntry) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `https://opsagent.dev/compare/${entry.slug}#page`,
      url: `https://opsagent.dev/compare/${entry.slug}`,
      name: entry.title,
      description: entry.description,
      dateModified: entry.asOf,
      isPartOf: { "@type": "WebSite", "@id": "https://opsagent.dev#website", url: "https://opsagent.dev", name: "OpsAgent" },
      breadcrumb: { "@id": `https://opsagent.dev/compare/${entry.slug}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `https://opsagent.dev/compare/${entry.slug}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "OpsAgent", item: "https://opsagent.dev" },
        { "@type": "ListItem", position: 2, name: `OpsAgent and ${entry.name}`, item: `https://opsagent.dev/compare/${entry.slug}` },
      ],
    },
  ],
});

/** One comparison page, rendered from its data entry. */
export function CompareView({ entry }: { entry: CompareEntry }) {
  const sources = [...new Set(entry.rows.map((r) => r.sourceUrl))];
  return (
    <FeaturePage slug={`compare-${entry.slug}`} kicker="Compare" title={entry.heading ?? `OpsAgent and ${entry.name}`} lead={entry.description}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd(entry)) }} />
      <p className="compare-asof">As of {longDate(entry.asOf)}. Every {entry.name} row links to the page it comes from.</p>
      <div className="compare-wrap">
        <table className="compare-table">
          <caption className="sr-only">OpsAgent and {entry.name} side by side</caption>
          <thead>
            <tr><th scope="col"></th><th scope="col">{entry.name}</th><th scope="col">OpsAgent</th></tr>
          </thead>
          <tbody>
            {entry.rows.map((r) => (
              <tr key={r.label}>
                <th scope="row">{r.label}</th>
                <td>
                  {r.them} <a href={r.sourceUrl} rel="noopener noreferrer" target="_blank" aria-label={`Source for ${r.label}`}>Source</a>
                </td>
                <td>{r.opsagent}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="compare-note">{PRICE_NOTE}</p>
      <FeatureSection Icon={I.NoWriteIcon} title="What OpsAgent does not do">
        <ul>
          {entry.notDo.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </FeatureSection>
      <section aria-labelledby="sources-h" className="compare-sources">
        <h2 id="sources-h">Sources</h2>
        <p>
          {entry.name} details were read from its own pages on {longDate(entry.asOf)}. Prices and features change; check
          them before you decide.
        </p>
        <ul>
          {sources.map((href) => (
            <li key={href}><a href={href} rel="noopener noreferrer" target="_blank">{href.replace(/^https:\/\/|\/$/g, "")}</a></li>
          ))}
        </ul>
      </section>
    </FeaturePage>
  );
}
