import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { generateMetadata, generateStaticParams } from "@/app/(marketing)/problems/[slug]/page";
import { ProblemView } from "@/components/marketing/ProblemView";
import { COMPARE } from "@/lib/marketing/compare";
import { PROBLEMS } from "@/lib/marketing/problems";

describe.each(PROBLEMS)("problem page $slug", (entry) => {
  const html = renderToStaticMarkup(createElement(ProblemView, { entry }));
  const sourced = [...entry.facts, entry.find, ...entry.steps];

  it("carries TechArticle and breadcrumb markup that parses", () => {
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((m) => JSON.parse(m[1] ?? "{}"));
    const graph = blocks.flatMap((b) => b["@graph"] ?? []);
    const article = graph.find((n) => n["@type"] === "TechArticle");
    expect(article).toMatchObject({ headline: entry.heading, dateModified: entry.asOf, mainEntityOfPage: `https://opsagent.dev/problems/${entry.slug}` });
    expect(graph.some((n) => n["@type"] === "BreadcrumbList")).toBe(true);
  });

  it("every AWS statement links to an AWS docs page", () => {
    for (const s of sourced) {
      expect(s.sourceUrl.startsWith("https://")).toBe(true);
      expect(new URL(s.sourceUrl).hostname).toMatch(/^(docs\.)?aws\.amazon\.com$/);
      expect(html).toContain(`href="${s.sourceUrl}"`);
    }
  });

  it("is dated and shows the date", () => {
    expect(entry.asOf).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(html).toContain("2026");
  });

  it("promises no leak detection and no fixes", () => {
    // "non-compliant" and NON_COMPLIANT are AWS Config's own terms for a resource a rule flags; claiming compliance is what is banned.
    expect(html).not.toMatch(/detects? (a )?leaked|auto-?remediat|SOC 2|(?<!non[-_ ])compliant/i);
    expect(entry.cannot.join(" ")).toMatch(/read-only|never/);
  });

  it("metadata fits search limits", async () => {
    expect(entry.title.length).toBeLessThanOrEqual(60);
    expect(entry.description.length).toBeLessThanOrEqual(155);
    const meta = await generateMetadata({ params: Promise.resolve({ slug: entry.slug }) });
    expect(meta.title).toBe(entry.title);
  });

  it("is in the sitemap and llms.txt, and its tool link goes to a real page", () => {
    expect(sitemap().map((e) => e.url)).toContain(`https://opsagent.dev/problems/${entry.slug}`);
    expect(readFileSync("public/llms.txt", "utf8")).toContain(`https://opsagent.dev/problems/${entry.slug}`);
    if (entry.tool) expect(html).toContain(`href="${entry.tool.href}"`);
  });
});

describe("problem routes", () => {
  it("only known slugs exist and an unknown slug is a 404", async () => {
    expect(generateStaticParams()).toEqual(PROBLEMS.map((p) => ({ slug: p.slug })));
    await expect(generateMetadata({ params: Promise.resolve({ slug: "nope" }) })).rejects.toThrow();
  });

  it("links the comparison that answers what to buy instead, and only to a page that exists", () => {
    for (const p of PROBLEMS) {
      if (!p.relatedCompare) continue;
      expect(COMPARE.map((c) => c.slug)).toContain(p.relatedCompare.slug);
      expect(renderToStaticMarkup(createElement(ProblemView, { entry: p }))).toContain(
        `href="/compare/${p.relatedCompare.slug}"`,
      );
    }
  });

  it("finding wording matches the brain check thresholds quoted on the page", () => {
    const flags = PROBLEMS.flatMap((p) => p.flags).join(" ");
    for (const t of ["90 days", "7 days", "30 days", "under 7 days", "22, 3389, 3306, 5432", "US$50", "5% CPU"]) expect(flags).toContain(t);
  });
});
