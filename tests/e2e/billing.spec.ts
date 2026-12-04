import { expect, test, type Page } from "@playwright/test";
import { signUp, sql } from "./helpers";

/** Seeds the newest organisation's billing columns (webhooks write them in production). */
function seed(status: string, extra = "") {
  sql(
    `UPDATE organisations SET billing_status = '${status}', stripe_subscription_id = 'sub_e2e', billing_tier = 'team',
     billing_quantity = 3 ${extra} WHERE id = (SELECT id FROM organisations ORDER BY created_at DESC LIMIT 1)`,
  );
}

const stubCheckout = (page: Page, url: string) =>
  page.route("**/v1/orgs/*/billing/checkout", (r) => r.fulfill({ json: { url } }));

test("billing page shows none state with Start free trial", async ({ page, request }) => {
  await signUp(page, request);
  await page.goto("/settings/billing");
  await expect(page.getByRole("heading", { name: "Billing" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Manage billing" })).toHaveCount(0);
  await stubCheckout(page, "https://checkout.stripe.com/c/pay/e2e");
  await page.route("https://checkout.stripe.com/**", (r) => r.fulfill({ contentType: "text/html", body: "stripe stub" }));
  await page.getByRole("button", { name: "Start free trial" }).click();
  await expect(page).toHaveURL(/^https:\/\/checkout\.stripe\.com\//);
});

test("checkout refuses a redirect to another host", async ({ page, request }) => {
  await signUp(page, request);
  await page.goto("/settings/billing");
  await stubCheckout(page, "https://evil.example/pay");
  await page.getByRole("button", { name: "Start free trial" }).click();
  await expect(page.locator("main").getByRole("alert")).toBeVisible();
  await expect(page).toHaveURL(/\/settings\/billing$/);
});

test("trialing shows days left, connections line and Manage billing", async ({ page, request }) => {
  await signUp(page, request);
  seed("trialing", ", trial_ends_at = now() + interval '9 days 12 hours', current_period_end = now() + interval '10 days'");
  await page.goto("/settings/billing");
  await expect(page.getByText("Trial: 10 days left")).toBeVisible();
  // Nothing is connected in this organisation, whatever the billed count says.
  await expect(page.getByText("No cloud account connected yet. Team is billed per connected cloud account, with a minimum of one.")).toBeVisible();
  await expect(page.getByText(/billed on Team/)).toHaveCount(0);
  await expect(page.getByText("1,000 AI credits per cloud account each period")).toBeVisible();
  await expect(page.getByRole("button", { name: "Manage billing" })).toBeVisible();
});

test("past_due banner shows", async ({ page, request }) => {
  await signUp(page, request);
  seed("past_due", ", past_due_since = now()");
  await page.goto("/dashboard");
  const banner = page.getByText("Your last payment failed. Update your card to keep OpsAgent running.");
  await expect(banner).toBeVisible();
  await expect(page.getByRole("link", { name: "Manage billing" }).first()).toBeVisible();
});

test("billing not set up shows a neutral line", async ({ page, request }) => {
  await signUp(page, request);
  await page.route("**/v1/orgs/*/billing", (r) =>
    r.fulfill({ status: 503, contentType: "application/problem+json", json: { code: "billing_unavailable", title: "x", status: 503 } }));
  await page.goto("/settings/billing");
  await expect(page.getByText("Billing isn't set up yet.")).toBeVisible();
  await expect(page.locator("main").getByRole("button")).toHaveCount(0);
});

test("connect AWS redirects to billing when enforced and none", async ({ page, request }) => {
  await signUp(page, request);
  await page.route("**/v1/orgs/*/billing", (r) =>
    r.fulfill({ json: { status: "none", enforced: true, over_limit: false, quantity: 0 } }));
  await page.goto("/onboarding/connect-aws");
  await expect(page).toHaveURL(/\/settings\/billing$/);
});

test("a new organisation is invited to start a trial, not told it is paused", async ({ page, request }) => {
  await signUp(page, request);
  let status = "none";
  await page.route("**/v1/orgs/*/billing", (r) =>
    r.fulfill({ json: { status, enforced: true, over_limit: false, quantity: 0 } }));
  await page.goto("/dashboard");
  await expect(page.getByText("Start your free trial to turn on checks.")).toBeVisible();
  await expect(page.getByText("OpsAgent is paused.")).toHaveCount(0);
  // Billing carries the trial panel itself, so the banner would only link to its own page.
  await page.goto("/settings/billing");
  await expect(page.locator("main").getByRole("button", { name: "Start free trial" })).toBeVisible();
  await expect(page.getByText("Start your free trial to turn on checks.")).toHaveCount(0);
  await page.goto("/dashboard");

  status = "trial_ended";
  await page.reload();
  await expect(page.getByText("OpsAgent is paused.")).toBeVisible();
});

test("a cancelled trial says when it ends and that nothing more is charged", async ({ page, request }) => {
  await signUp(page, request);
  const ends = new Date(Date.now() + 5 * 864e5).toISOString();
  await page.route("**/v1/orgs/*/billing", (r) =>
    r.fulfill({ json: { status: "trialing", enforced: true, over_limit: false, quantity: 1, trial_ends_at: ends, cancel_at_period_end: true } }));
  await page.goto("/settings/billing");
  await expect(page.getByText(/Cancelled\. Your trial ends .* won't be charged again\./)).toBeVisible();
  await expect(page.getByText(/days left/)).toHaveCount(0);
});

test("someone whose trial is used is offered a plan, not another free trial", async ({ page, request }) => {
  await signUp(page, request);
  await page.route("**/v1/orgs/*/billing", (r) =>
    r.fulfill({ json: { status: "none", enforced: true, over_limit: false, quantity: 0, trial_available: false } }));
  await page.goto("/settings/billing");
  await expect(page.getByText("Your free trial has been used.")).toBeVisible();
  await expect(page.locator("main").getByRole("button", { name: "Start plan" })).toBeVisible();
  await expect(page.locator("main").getByRole("button", { name: "Start free trial" })).toHaveCount(0);
  await expect(page.getByText("Start a plan to turn on checks.")).toHaveCount(0);
});

test("an owner on a trial sees the days left and upgrades to Scale from the top bar", async ({ page, request }) => {
  await signUp(page, request);
  const ends = new Date(Date.now() + 9.5 * 864e5).toISOString();
  let billing = { status: "trialing", tier: "team", enforced: true, over_limit: false, quantity: 1, trial_ends_at: ends };
  await page.route("**/v1/orgs/*/billing", (r) => r.fulfill({ json: billing }));
  let asked: unknown;
  await page.route("**/v1/orgs/*/billing/plan", (r) => {
    asked = r.request().postDataJSON();
    billing = { ...billing, tier: "scale" };
    return r.fulfill({ json: billing });
  });
  await page.goto("/dashboard");
  const bar = page.getByRole("banner");
  await expect(bar.getByText("Free trial · 10 days left")).toBeVisible();
  await bar.getByRole("button", { name: "Upgrade" }).click();
  const dialog = page.getByRole("dialog", { name: "Upgrade your plan" });
  await expect(dialog.getByRole("radio", { name: /Scale/ })).toBeChecked();
  await expect(dialog.getByText("$599")).toBeVisible();
  await dialog.getByRole("button", { name: "Upgrade to Scale" }).click();
  await expect(dialog).toBeHidden();
  expect(asked).toEqual({ tier: "scale" });
  await expect(bar.getByRole("button", { name: "Upgrade" })).toHaveCount(0);
});

test("with no plan an owner picks any plan, and checkout is asked for that tier", async ({ page, request }) => {
  await signUp(page, request);
  await page.goto("/settings/billing");
  const main = page.locator("main");
  await expect(main.getByText("Starter is US$99 and Scale is US$599 a month per connected cloud account, plus tax where applicable. Both start paid at once, with no free trial.")).toBeVisible();
  // Brain is stubbed and the redirect refused, so each click stays on the page and only the request is checked.
  let asked: unknown;
  await page.route("**/v1/orgs/*/billing/checkout", (r) => {
    asked = r.request().postDataJSON();
    return r.fulfill({ json: { url: "https://evil.example/pay" } });
  });
  for (const [name, tier] of [["Choose Starter", "starter"], ["Choose Scale", "scale"], ["Start free trial", "team"]]) {
    asked = undefined;
    await main.getByRole("button", { name }).click();
    await expect.poll(() => asked).toEqual({ tier });
    await expect(main.getByRole("button", { name })).toBeEnabled();
  }
});

test("a cancelled organisation still reaches its invoices, and can buy any plan without a trial", async ({ page, request }) => {
  await signUp(page, request);
  await page.route("**/v1/orgs/*/billing", (r) =>
    r.fulfill({ json: { status: "canceled", tier: "team", enforced: true, over_limit: false, quantity: 0, cancel_at_period_end: false, trial_available: true } }));
  await page.goto("/settings/billing");
  const main = page.locator("main");
  await expect(main.getByRole("button", { name: "Manage billing" })).toBeVisible();
  for (const name of ["Start plan", "Choose Starter", "Choose Scale"]) await expect(main.getByRole("button", { name })).toBeVisible();
  await expect(main.getByRole("button", { name: "Start free trial" })).toHaveCount(0);
  await expect(main.getByText("14-day free trial on the Team plan")).toHaveCount(0);
});

// Billing-exempt organisations (brain #181, spec billing.md items 19 to 23): the response is stubbed, so this needs no brain change.
const exemptBilling = { status: "none", enforced: true, over_limit: false, quantity: 0, trial_available: true, cancel_at_period_end: false, billing_exempt: true };
const stubBilling = (page: Page, json: object) => page.route("**/v1/orgs/*/billing", (r) => r.fulfill({ json }));

test("an exempt organisation sees a Billing exempt label instead of the plan picker", async ({ page, request }) => {
  await signUp(page, request);
  await stubBilling(page, exemptBilling);
  await page.goto("/settings/billing");
  const main = page.locator("main");
  await expect(main.getByText("Billing exempt")).toBeVisible();
  await expect(main.getByText("Billing is not required for this organisation.")).toBeVisible();
  await expect(main.getByRole("button")).toHaveCount(0);
  await expect(main.getByText("14-day free trial on the Team plan")).toHaveCount(0);
  await page.goto("/dashboard");
  await expect(page.getByText("Start your free trial to turn on checks.")).toHaveCount(0);
  await expect(page.getByText("OpsAgent is paused.")).toHaveCount(0);
});

test("an exempt organisation's checklist has no trial step to start, and Connect AWS opens without Billing", async ({ page, request }) => {
  await signUp(page, request);
  await stubBilling(page, exemptBilling);
  await page.goto("/dashboard");
  const checklist = page.getByRole("list", { name: "Setup" });
  const row = checklist.getByRole("listitem").filter({ hasText: "Billing is not required for this organisation" });
  await expect(row).toHaveAttribute("data-state", "done");
  await expect(page.getByRole("link", { name: "Start free trial" })).toHaveCount(0);
  await expect(checklist.getByRole("listitem").filter({ hasText: /^Connect a cloud account/ })).toHaveAttribute("data-state", "current");
  await page.goto("/onboarding/connect-aws");
  await expect(page.getByRole("heading", { name: "Connect an AWS account" })).toBeVisible();
  await expect(page).toHaveURL(/\/onboarding\/connect-aws$/);
  await expect(page.getByText("The trial covers one.")).toHaveCount(0);
});

test("without billing_exempt in the response (brain not yet deployed) the trial is still required", async ({ page, request }) => {
  await signUp(page, request);
  await stubBilling(page, { status: "none", enforced: true, over_limit: false, quantity: 0 });
  await page.goto("/dashboard");
  await expect(page.getByText("Start your free trial to turn on checks.")).toBeVisible();
  await page.goto("/onboarding/connect-aws");
  await expect(page).toHaveURL(/\/settings\/billing$/);
});
