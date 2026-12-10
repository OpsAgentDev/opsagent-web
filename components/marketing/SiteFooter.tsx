import Link from "next/link";
import { CookieSettings } from "@/components/marketing/Analytics";
import { FooterBadges } from "@/components/marketing/FooterBadges";
import { NAV } from "@/components/marketing/SiteHeader";
import { COMPARE } from "@/lib/marketing/compare";
import { PROBLEMS } from "@/lib/marketing/problems";
import { ThemeSwitch } from "@/components/theme-switch";

// Every content page is linked from every page, so crawlers reach them without the sitemap.
const TOOLS = [
  { href: "/tools/security-group-check", label: "Security group checker" },
  { href: "/tools/iam-credential-report-check", label: "IAM credential report checker" },
  { href: "/tools/iam-trust-policy-check", label: "IAM trust policy checker" },
];
const GUIDES = [
  { href: "/docs/read-only-aws-access", label: "Read-only AWS access" },
  { href: "/docs/trace-a-posture-finding", label: "Trace a posture finding" },
  ...COMPARE.map((c) => ({ href: `/compare/${c.slug}`, label: `vs ${c.name}` })),
  ...PROBLEMS.map((p) => ({ href: `/problems/${p.slug}`, label: p.short })),
  ...TOOLS,
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>OpsAgent is a product of Binary Labs LLC.</p>
      <nav aria-label="Footer" className="site-footer-links">
        {[...NAV, { href: "/privacy", label: "Privacy" }, { href: "/terms", label: "Terms" }, { href: "/status", label: "Status" }, { href: "/sample-report", label: "Sample report" }].map((l) => (
          <Link key={l.href} href={l.href}>{l.label}</Link>
        ))}
        <CookieSettings />
      </nav>
      <nav aria-label="Guides and tools" className="site-footer-links site-footer-guides">
        {GUIDES.map((l) => (
          <Link key={l.href} href={l.href}>{l.label}</Link>
        ))}
      </nav>
      <ThemeSwitch />
      <FooterBadges />
    </footer>
  );
}
