/* Directory badges in a slow footer carousel. Each badge's markup is verbatim from its directory (their crawlers match it), so do not alter href, src, rel, alt or data attributes. */
/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";

// Light variants only, except where a directory gives both (neeed, huzzler). Keyed by host so the order and the repeat copy are stable.
const BADGES: { key: string; node: ReactNode }[] = [
  {
    key: "twelve-tools",
    node: (
      <a href="https://twelve.tools" target="_blank">
        <img src="https://twelve.tools/badge1-light.svg" alt="Featured on Twelve Tools" width="148" height="40" />
      </a>
    ),
  },
  {
    key: "turbo0",
    node: (
      <a href="https://turbo0.com/item/opsagent" target="_blank" rel="noopener noreferrer">
        <img src="https://img.turbo0.com/badge-listed-light.svg" alt="Listed on Turbo0" style={{ height: "54px", width: "auto" }} />
      </a>
    ),
  },
  {
    key: "startup-fame",
    node: (
      <a href="https://startupfa.me/s/opsagent?utm_source=opsagent.dev" target="_blank">
        <img src="https://startupfa.me/badges/featured-badge-small.webp" alt="OpsAgent - Featured on Startup Fame" width="224" height="36" />
      </a>
    ),
  },
  {
    key: "nick-launches",
    node: (
      <a href="https://nicklaunches.com/products/opsagent/" target="_blank" rel="noopener">
        <img src="https://nicklaunches.com/badges/featured.png" alt="OpsAgent on Nick Launches" width="244" height="56" />
      </a>
    ),
  },
  {
    key: "aura-plus-plus",
    node: (
      <a href="https://auraplusplus.com/projects/opsagent" target="_blank" rel="noopener" title="View this project on Aura++">
        <img src="https://auraplusplus.com/images/badges/featured-on-light.svg" alt="Featured on Aura++" width="150" height="44" />
      </a>
    ),
  },
  {
    key: "needle",
    node: (
      <a href="https://useneedle.net/directory/opsagent" target="_blank" rel="noopener noreferrer">
        <img src="https://api.useneedle.net/api/directory/badges/opsagent.svg" alt="Listed on Needle Directory" height="44" />
      </a>
    ),
  },
  {
    key: "submit-for-backlinks",
    node: (
      <a
        href="https://submitforbacklinks.com/badge/sfE5lnDP98wLNOFzlZfdkY3I?ref=badge" // gitleaks:allow (public badge id, published in the page HTML)
        target="_blank"
        rel="noopener"
        data-s4b-token="sfE5lnDP98wLNOFzlZfdkY3I" // gitleaks:allow
        data-s4b-theme="light"
      >
        <img src="https://submitforbacklinks.com/api/badge/sfE5lnDP98wLNOFzlZfdkY3I.svg?variant=verified&theme=light" alt="OpsAgent , Verified on SubmitForBacklinks" width="220" height="48" loading="lazy" />
      </a>
    ),
  },
  {
    key: "artificin",
    node: (
      <a href="https://artificin.com" target="_blank" rel="nofollow noopener">
        <img src="https://artificin.com/badges/Artificin-badge.png" alt="Featured on Artificin" />
      </a>
    ),
  },
  {
    key: "publishyoursaas",
    node: (
      <a href="https://publishyoursaas.com" target="_blank" rel="noopener" data-publishyoursaas-badge="manual-submission">
        <img src="https://publishyoursaas.com/publishyoursaas-badge.svg" alt="Listed on PublishYourSaaS" width="240" height="60" />
      </a>
    ),
  },
  {
    key: "showmebest",
    node: (
      <a href="https://showmebest.ai" target="_blank">
        <img src="https://showmebest.ai/badge/feature-badge-white.webp" alt="Featured on ShowMeBestAI" width="220" height="60" />
      </a>
    ),
  },
  {
    key: "braginpublic",
    node: (
      <a href="https://braginpublic.com/?utm_source=badge&utm_medium=referral" target="_blank" rel="noopener">
        <img src="https://braginpublic.com/badge?theme=light" alt="Featured on Brag in Public" width="208" height="54" />
      </a>
    ),
  },
  {
    key: "shiporsleep",
    node: (
      <a href="https://shiporsleep.com/" target="_blank" rel="noopener">
        <img src="https://shiporsleep.com/badges/listed-on-shiporsleep.svg" alt="Listed on ShipOrSleep" width="190" height="56" />
      </a>
    ),
  },
  {
    key: "allmcps",
    node: (
      <a href="https://allmcps.com/mcp/opsagent?verify=bef3e24d-bbb0-41b0-b51e-3611abfb2779">
        <img src="https://allmcps.com/api/badge/opsagent?style=directory" alt="AllMCPs" height="40" />
      </a>
    ),
  },
  {
    // Neeed's and Huzzler's markup is verbatim, rel="nofollow" included (link policy: directory links are never followed). Each
    // has a second image for the other theme; marketing.css shows one by theme, and the link itself is unchanged.
    key: "neeed",
    node: (
      <a href="https://neeed.directory/products/opsagent-by-binary-lab?utm_source=opsagent-by-binary-lab" target="_blank" rel="nofollow noopener">
        <img className="badge-for-light" src="https://neeed.directory/badges/neeed-badge-light.svg" alt="Featured on neeed.directory" width="139" height="20" />
        <img className="badge-for-dark" src="https://neeed.directory/badges/neeed-badge-dark.svg" alt="Featured on neeed.directory" width="139" height="20" />
      </a>
    ),
  },
  {
    key: "huzzler",
    node: (
      <a href="https://huzzler.so/products/sqDJGE4nQS/opsagent-dev?utm_source=huzzler_product_website&utm_medium=badge&utm_campaign=free_listing" target="_blank" rel="nofollow noopener noreferrer">
        <img className="badge-for-dark" alt="Huzzler Embed Badge" src="https://huzzler.so/assets/images/embeddable-badges/featured.png" width="159" height="55" />
        <img className="badge-for-light" alt="Huzzler Embed Badge" src="https://huzzler.so/assets/images/embeddable-badges/featured-light.png" width="159" height="55" />
      </a>
    ),
  },
  {
    // ShapelessAI's markup, converted to JSX (style string -> object); href, target, rel, title and the image src are as given.
    // The footer's 40px image rule would resize the 30px logo, so marketing.css exempts this badge.
    key: "shapelessai",
    node: (
      <a
        href="https://shapelessai.com/ai-tools/opsagent?utm_source=opsagent.dev"
        target="_blank"
        rel="nofollow noopener noreferrer"
        title="OpsAgent - Featured on ShapelessAI"
        style={{ display: "inline-flex", alignItems: "center", gap: "12px", height: "56px", padding: "0 20px 0 14px", borderRadius: "14px", background: "#f8f8f4", border: "1.5px solid #cbd9f2", boxSizing: "border-box", textDecoration: "none", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, Helvetica, Arial, sans-serif", lineHeight: 1 }}
      >
        <img src="https://shapelessai.com/brand/logo-mark.png" alt="" width="54" height="30" style={{ display: "block", height: "30px", width: "auto" }} />
        <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          <span style={{ fontSize: "10px", fontWeight: 700, letterSpacing: ".16em", color: "#595f66" }}>FEATURED ON</span>
          <span style={{ fontSize: "20px", fontWeight: 700, letterSpacing: "-.02em", color: "#08090b" }}>Shapeless<span style={{ color: "#2e66db" }}>AI</span></span>
        </span>
      </a>
    ),
  },
  {
    // Hype Star's markup verbatim (class -> className), rel="noopener nofollow" included. marketing.css keeps its 140x24 size.
    key: "hype-star",
    node: (
      <a className="hypestar-badge hypestar-badge--auto" data-hypestar-theme="auto" href="https://hypestar.org/?utm_source=supporter_badge&utm_medium=referral&utm_campaign=hype_star_badge" target="_blank" rel="noopener nofollow">
        <img className="hypestar-badge__image" src="https://hypestar.org/badges/support-hype-star-auto-v2.svg" alt="Verified" width="140" height="24" loading="lazy" decoding="async" />
      </a>
    ),
  },
  {
    key: "toolsify",
    // Toolsify's exact text, typo included.
    node: (
      <a href="https://toolsify.ai/" title="Toolsify AI Tools Directory">Toolsify AI Tools Diresctory</a>
    ),
  },
];

/* The second set only makes the loop seamless: hidden from assistive tech, not focusable, and not shown at all unless the carousel moves. */
export function FooterBadges() {
  return (
    <div className="site-footer-badges" aria-label="Directories that list OpsAgent" role="group">
      <div className="site-footer-badges-track">
        <ul className="site-footer-badges-set">
          {BADGES.map((b) => <li key={b.key}>{b.node}</li>)}
        </ul>
        <ul className="site-footer-badges-set site-footer-badges-repeat" aria-hidden="true" inert>
          {BADGES.map((b) => <li key={b.key}>{b.node}</li>)}
        </ul>
      </div>
    </div>
  );
}
