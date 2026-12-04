"use client";
import { OrgLink } from "@/components/org-link";
import type { Billing } from "@/lib/api/client";
import { isExempt } from "@/lib/billing";

const READ_ONLY = new Set(["paused", "canceled", "trial_ended"]);

/** Billing notices above every app page. Silent when billing isn't set up or can't be read. `onBilling`: the Billing page offers the start itself. */
export function BillingBanner({ data, onBilling }: { data: Billing | null | undefined; onBilling?: boolean }) {
  if (!data) return null;
  // An exempt organisation is never read-only and has no limit; only a failed card on a real subscription is still news.
  const exempt = isExempt(data);
  return (
    <>
      {data.status === "past_due" && (
        <p role="status" className="banner warn">
          Your last payment failed. Update your card to keep OpsAgent running.{" "}
          <OrgLink href="/settings/billing">Manage billing</OrgLink>
        </p>
      )}
      {data.enforced && !exempt && data.status === "none" && !onBilling && (
        <p role="status" className="banner">
          {data.trial_available === false ? "Start a plan to turn on checks. " : "Start your free trial to turn on checks. "}
          <OrgLink href="/settings/billing">{data.trial_available === false ? "Start plan" : "Start free trial"}</OrgLink>
        </p>
      )}
      {data.enforced && !exempt && READ_ONLY.has(data.status) && (
        <p role="status" className="banner warn">
          OpsAgent is paused. Start or renew your plan to resume checks. <OrgLink href="/settings/billing">Billing</OrgLink>
        </p>
      )}
      {data.enforced && !exempt && data.over_limit && (
        <p role="status" className="banner warn">
          You&apos;re over your plan&apos;s member or integration limit. Remove some or change plan.{" "}
          <OrgLink href="/settings/billing">Billing</OrgLink>
        </p>
      )}
    </>
  );
}
