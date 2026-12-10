import type { Metadata } from "next";
import { SignupCta } from "@/components/marketing/SignupCta";
import { Agent, Checks, Delivery, PricingPointer, ReadOnly, Trust } from "@/components/marketing/LandingSections";
import { DashboardSample } from "@/components/marketing/LandingVisuals";
import { closingLine } from "@/lib/signups";
import "./home.css";

// AllMCPs ownership check for the directory listing; it must stay in the homepage's served head.
export const metadata: Metadata = {
  other: { "allmcps-verification": "allmcps-site-verification=opsagent:bef3e24d-bbb0-41b0-b51e-3611abfb2779" },
};

// sameAs names the profiles that are this organisation and no other one; only add a profile we
// control. The brand name is shared with an unrelated project on GitHub and with Google's and AWS's
// ops agents, so alternateName and disambiguatingDescription keep our entity unambiguous to a crawler.
const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://opsagent.dev#organization",
  name: "OpsAgent",
  url: "https://opsagent.dev",
  logo: "https://opsagent.dev/icon.svg",
  alternateName: "OpsAgent by Binary Labs",
  legalName: "Binary Labs LLC",
  description:
    "OpsAgent is a read-only AWS checker for small teams: it checks your account every night and explains what is risky in plain words.",
  disambiguatingDescription:
    "OpsAgent by Binary Labs checks an AWS account every night, read-only. It is not Google Cloud's Ops Agent or AWS's Ops Agent.",
  sameAs: ["https://github.com/OpsAgentDev"],
};

export default function Home() {
  return (
    <main className="lp">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      {/* Every "Join the waitlist" link on the site points at #waitlist. */}
      <section className="hero" id="waitlist">
        <div className="hero-text">
          <p className="hero-pill">Read-only. It never changes anything.</p>
          <h1>Your AWS account, checked every night, explained in plain words.</h1>
          <p className="lead">
            OpsAgent is a read-only AI ops agent for teams with no ops person. It scans your AWS account every night
            and sends one short briefing each morning: what is risky and what to do about it. It never changes
            anything. AWS is the first supported provider.
          </p>
          <SignupCta source="landing-hero" />
          <p className="hero-note">
            Checks for urgent exposures every 15 minutes, day and night, and alerts you right away. Everything else waits for the morning briefing.
          </p>
          <p className="hero-who">
            Built for the founding engineer who owns the cloud bill, and for the developer who inherited the
            infrastructure when the contractor left.
          </p>
        </div>
        <DashboardSample />
      </section>

      <Checks />
      <ReadOnly />
      <Delivery />
      <Agent />
      <PricingPointer />
      <Trust />

      <section className="lp-closing" aria-labelledby="closing-h">
        <h2 id="closing-h">Get your ops teammate.</h2>
        <p>{closingLine()}</p>
        <SignupCta source="landing-footer" />
      </section>
    </main>
  );
}
