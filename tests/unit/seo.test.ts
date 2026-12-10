import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import Home from "@/app/(marketing)/page";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";

const homeHtml = renderToStaticMarkup(createElement(Home));

describe("seo", () => {
  it("sitemap lists https pages only", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toContain("https://opsagent.dev/pricing");
    expect(urls.every((u) => new URL(u).origin === "https://opsagent.dev")).toBe(true);
  });
  it("dated pages carry their own as-of date as lastModified, others carry none", () => {
    const entries = sitemap();
    const backup = entries.find((e) => e.url === "https://opsagent.dev/problems/missing-aws-backups");
    expect(backup?.lastModified).toBe("2026-12-10");
    for (const e of entries) {
      if (e.lastModified !== undefined) expect(String(e.lastModified)).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
    expect(entries.find((e) => e.url === "https://opsagent.dev/pricing")?.lastModified).toBeUndefined();
  });
  it("robots allows all and points to the sitemap", () => {
    expect(robots().sitemap).toBe("https://opsagent.dev/sitemap.xml");
    expect(robots().rules).toMatchObject({ allow: "/" });
  });

  it("the homepage organization names the profiles that are this entity", () => {
    const block = homeHtml.match(/<script type="application\/ld\+json">(.*?)<\/script>/);
    expect(block).not.toBeNull();
    const ld = JSON.parse((block?.[1] ?? "").replaceAll("&quot;", '"'));
    expect(ld["@type"]).toBe("Organization");
    expect(ld["@id"]).toBe("https://opsagent.dev#organization");
    // The brand name is shared with an unrelated GitHub project; sameAs is what separates them.
    expect(ld.sameAs).toContain("https://github.com/OpsAgentDev");
    for (const url of ld.sameAs) expect(new URL(url).protocol).toBe("https:");
    expect(ld.alternateName).toBe("OpsAgent by Binary Labs");
    expect(ld.legalName).toBe("Binary Labs LLC");
    expect(ld.disambiguatingDescription).toContain("not Google Cloud's Ops Agent or AWS's Ops Agent");
  });
});
