import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { SiteFooter } from "@/components/marketing/SiteFooter";
import { COMPARE } from "@/lib/marketing/compare";
import { PROBLEMS } from "@/lib/marketing/problems";

describe("footer", () => {
  it("links every compare, problem and tool page from every page", () => {
    const html = renderToStaticMarkup(createElement(SiteFooter));
    const hrefs = [
      ...COMPARE.map((c) => `/compare/${c.slug}`),
      ...PROBLEMS.map((p) => `/problems/${p.slug}`),
      "/tools/security-group-check",
      "/tools/iam-credential-report-check",
      "/tools/iam-trust-policy-check",
    ];
    for (const href of hrefs) expect(html).toContain(`href="${href}"`);
  });
});

describe("footer directory badges", () => {
  const html = renderToStaticMarkup(createElement(SiteFooter));
  const anchors = (href: string) => html.match(new RegExp(`<a [^>]*href="${href.replace(/[?&.]/g, (c) => `\\${c}`)}"[^>]*>`, "g")) ?? [];

  it("links Neeed and Huzzler exactly as the directories gave them, nofollow, with an image per theme", () => {
    const neeed = "https://neeed.directory/products/opsagent-by-binary-lab?utm_source=opsagent-by-binary-lab";
    const huzzler = "https://huzzler.so/products/sqDJGE4nQS/opsagent-dev?utm_source=huzzler_product_website&amp;utm_medium=badge&amp;utm_campaign=free_listing";
    for (const [href, rel] of [[neeed, "nofollow noopener"], [huzzler, "nofollow noopener noreferrer"]] as [string, string][]) {
      const found = anchors(href);
      expect(found.length).toBeGreaterThan(0);
      for (const a of found) expect(a).toContain(`rel="${rel}"`);
    }
    for (const src of [
      "https://neeed.directory/badges/neeed-badge-light.svg",
      "https://neeed.directory/badges/neeed-badge-dark.svg",
      "https://huzzler.so/assets/images/embeddable-badges/featured.png",
      "https://huzzler.so/assets/images/embeddable-badges/featured-light.png",
    ]) expect(html).toContain(`src="${src}"`);
  });

  it("links ShapelessAI as given, nofollow noopener noreferrer, in the server-rendered footer", () => {
    const found = anchors("https://shapelessai.com/ai-tools/opsagent?utm_source=opsagent.dev");
    expect(found.length).toBeGreaterThan(0);
    for (const a of found) {
      expect(a).toContain('rel="nofollow noopener noreferrer"');
      expect(a).toContain('target="_blank"');
      expect(a).toContain('title="OpsAgent - Featured on ShapelessAI"');
    }
    expect(html).toContain('src="https://shapelessai.com/brand/logo-mark.png"');
    expect(html).toContain("FEATURED ON");
  });

  it("shows the Hype Star badge as a plain img at its own size, noopener nofollow", () => {
    const found = anchors("https://hypestar.org/?utm_source=supporter_badge&amp;utm_medium=referral&amp;utm_campaign=hype_star_badge");
    expect(found.length).toBeGreaterThan(0);
    for (const a of found) expect(a).toContain('rel="noopener nofollow"');
    expect(html).toContain('src="https://hypestar.org/badges/support-hype-star-auto-v2.svg" alt="Verified" width="140" height="24"');
    expect(html).not.toContain("<noscript");
  });

  it("never marks a footer link dofollow", () => {
    expect(html).not.toMatch(/dofollow/i);
  });
});
