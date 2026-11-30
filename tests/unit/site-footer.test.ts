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
