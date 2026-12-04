import { expect, test } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { BillingBanner } from "@/components/billing-banner";
import { accountsLine, checkoutOffers, daysLeftText, EXEMPT_LABEL, hadSubscription, isExempt, PAID_AT_ONCE, planLine, upgradePlans } from "@/lib/billing";

const now = Date.parse("2026-11-16T12:00:00Z");
const inDays = (d: number) => new Date(now + d * 864e5).toISOString();

test("the plan line names the tier, the trial's days left, or what is wrong", () => {
  expect(planLine(null)).toBeNull();
  expect(planLine(undefined)).toBeNull();
  expect(planLine({ status: "none", tier: null })).toBe("No plan");
  expect(planLine({ status: "trial_ended", tier: "team" })).toBe("No plan");
  expect(planLine({ status: "trialing", tier: "team", trial_ends_at: inDays(10) }, now)).toBe("Free trial · 10 days left");
  expect(planLine({ status: "trialing", tier: "team", trial_ends_at: inDays(0.5) }, now)).toBe("Free trial · 1 day left");
  expect(planLine({ status: "trialing", tier: "team", trial_ends_at: inDays(-0.1) }, now)).toBe("Free trial · last day");
  expect(planLine({ status: "trialing", tier: null }, now)).toBe("Free trial");
  expect(planLine({ status: "trialing", tier: "team", trial_ends_at: inDays(3), cancel_at_period_end: true }, now)).toMatch(/^Free trial · ends /);
  expect(planLine({ status: "active", tier: "scale" })).toBe("Scale");
  expect(planLine({ status: "active", tier: "team" })).toBe("Team");
  expect(planLine({ status: "active", tier: null })).toBeNull();
  expect(planLine({ status: "past_due", tier: "team" })).toBe("Payment failed");
  expect(planLine({ status: "paused", tier: "team" })).toBe("Paused");
});

test("an upgrade is offered only to a running, enforced plan below Scale, nearest tier first", () => {
  const ids = (b: Parameters<typeof upgradePlans>[0]) => upgradePlans(b).map((p) => p.id);
  expect(ids({ status: "trialing", tier: "team", enforced: true })).toEqual(["scale"]);
  expect(ids({ status: "active", tier: "team", enforced: true })).toEqual(["scale"]);
  expect(ids({ status: "active", tier: "starter", enforced: true })).toEqual(["team", "scale"]);
  expect(ids({ status: "active", tier: "scale", enforced: true })).toEqual([]);
  expect(ids({ status: "active", tier: "team", enforced: false })).toEqual([]);
  for (const status of ["none", "past_due", "paused", "canceled", "trial_ended"]) expect(ids({ status, tier: "team", enforced: true })).toEqual([]);
  expect(ids({ status: "active", tier: null, enforced: true })).toEqual([]);
  expect(ids(null)).toEqual([]);
});

test("days left are counted in words", () => {
  expect(daysLeftText(2)).toBe("2 days left");
  expect(daysLeftText(1)).toBe("1 day left");
  expect(daysLeftText(0)).toBe("last day");
});

test("the billed line says so when no cloud account is connected yet", () => {
  expect(accountsLine("Team", 1, 0)).toBe("No cloud account connected yet. Team is billed per connected cloud account, with a minimum of one.");
  expect(accountsLine("Team", 1, 1)).toBe("1 cloud account billed on Team");
  expect(accountsLine("Scale", 3, 3)).toBe("3 cloud accounts billed on Scale");
  expect(accountsLine("Team", 1)).toBe("1 cloud account billed on Team"); // connections unreadable
});

test("the start banner is not shown on the Billing page; the other notices are", () => {
  const banner = (status: string, onBilling: boolean) =>
    renderToStaticMarkup(createElement(BillingBanner, { onBilling, data: { status, enforced: true, over_limit: false, quantity: 0, cancel_at_period_end: false, trial_available: true, billing_exempt: false } }));
  expect(banner("none", false)).toContain("Start your free trial to turn on checks.");
  expect(banner("none", true)).toBe("");
  expect(banner("trial_ended", true)).toContain("OpsAgent is paused.");
});

test("without a subscription all three plans are offered; only a first Team subscription is a free trial", () => {
  const offers = (status: string, trial_available: boolean) => checkoutOffers({ status, trial_available }).map((o) => [o.tier, o.label]);
  const paid = [["starter", "Choose Starter"], ["scale", "Choose Scale"]];
  expect(offers("none", true)).toEqual([["team", "Start free trial"], ...paid]);
  expect(offers("none", false)).toEqual([["team", "Start plan"], ...paid]);
  for (const status of ["canceled", "trial_ended"]) expect(offers(status, true)).toEqual([["team", "Start plan"], ...paid]);
  expect(PAID_AT_ONCE).toBe("Starter is US$99 and Scale is US$599 a month per connected cloud account, plus tax where applicable. Both start paid at once, with no free trial.");
});

test("Manage billing is offered once there has ever been a subscription", () => {
  expect(hadSubscription({ status: "none" })).toBe(false);
  for (const status of ["trialing", "active", "past_due", "paused", "canceled", "trial_ended"]) expect(hadSubscription({ status })).toBe(true);
});

// Billing-exempt organisations. Spec: ArchBoss docs/tech-spec/billing.md items 19 to 23.
const exemptData = (over: Record<string, unknown> = {}) =>
  ({ status: "none", enforced: true, over_limit: false, quantity: 0, cancel_at_period_end: false, trial_available: true, billing_exempt: true, ...over }) as Parameters<typeof BillingBanner>[0]["data"];
const exemptBanner = (data: ReturnType<typeof exemptData>, onBilling = false) => renderToStaticMarkup(createElement(BillingBanner, { data, onBilling }));

test("a missing billing_exempt (brain not yet deployed) counts as not exempt", () => {
  expect(isExempt(undefined)).toBe(false);
  expect(isExempt(null)).toBe(false);
  expect(isExempt({})).toBe(false);
  expect(isExempt({ billing_exempt: false })).toBe(false);
  expect(isExempt({ billing_exempt: true })).toBe(true);
  const old: Record<string, unknown> = { ...exemptData() };
  delete old.billing_exempt;
  expect(exemptBanner(old as ReturnType<typeof exemptData>)).toContain("Start your free trial to turn on checks.");
});

test("an exempt organisation is told nothing about starting a trial, being paused or being over a limit", () => {
  expect(exemptBanner(exemptData())).toBe("");
  for (const status of ["canceled", "trial_ended", "paused"]) expect(exemptBanner(exemptData({ status }))).toBe("");
  expect(exemptBanner(exemptData({ over_limit: true }))).toBe("");
  // A failed card on a real subscription is still worth saying.
  expect(exemptBanner(exemptData({ status: "past_due" }))).toContain("Your last payment failed.");
});

test("a non-exempt organisation keeps every notice", () => {
  expect(exemptBanner(exemptData({ billing_exempt: false }))).toContain("Start your free trial to turn on checks.");
  expect(exemptBanner(exemptData({ billing_exempt: false, status: "trial_ended" }))).toContain("OpsAgent is paused.");
  expect(exemptBanner(exemptData({ billing_exempt: false, over_limit: true }))).toContain("over your plan");
});

test("the plan line says Billing exempt when exempt with no plan, and the plan otherwise", () => {
  expect(planLine({ status: "none", tier: null, billing_exempt: true })).toBe(EXEMPT_LABEL);
  expect(planLine({ status: "none", tier: null, billing_exempt: false })).toBe("No plan");
  expect(planLine({ status: "none", tier: null })).toBe("No plan");
  expect(planLine({ status: "active", tier: "team", billing_exempt: true })).toBe("Team");
  expect(planLine({ status: "canceled", tier: null, billing_exempt: true })).toBe(EXEMPT_LABEL);
  expect(planLine({ status: "trial_ended", tier: "team", billing_exempt: true })).toBe(EXEMPT_LABEL);
  expect(planLine({ status: "canceled", tier: null, billing_exempt: false })).toBe("No plan");
});
