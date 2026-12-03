// Competitor claims on /compare/<slug>. Rule: a row exists only if its `them` text is stated on the page at
// `sourceUrl` (an official page of the competitor) as of `asOf`. Re-check every row monthly; drop any you cannot
// confirm. The OpsAgent column comes from the PRD and `docs/tech-spec/mvp-marketing.md`, never from the source.

export type CompareRow = { label: string; opsagent: string; them: string; sourceUrl: string };

export type CompareEntry = {
  slug: string;
  name: string;
  /** Page title and search-result title. */
  title: string;
  /** The h1, when "OpsAgent and <name>" does not read well. */
  heading?: string;
  /** Meta description, and the lead paragraph under the heading. */
  description: string;
  /** ISO date the rows were last checked against their sources. */
  asOf: string;
  rows: CompareRow[];
  /** What OpsAgent does not do, in its own words. */
  notDo: string[];
};

// The OpsAgent column, from the PRD and `docs/tech-spec/mvp-marketing.md`. Shared so every page says the same thing.
const WHAT_IT_DOES =
  "Runs eleven deterministic checks on your AWS account every night and tells you what to fix. Urgent exposures are checked every 15 minutes. Each finding cites its resource, evidence and check; Dashboard AI explains it in plain language once an owner turns it on.";
const PRICE =
  "Flat per cloud account per month: Starter US$99, Team US$299, Scale US$599, plus tax where applicable. It does not change with how much the agent finds. AI credit top-ups are optional.";
const AI_AGENTS =
  "An MCP server: Claude, Cursor or any MCP client reads findings and evidence. With an owner's approval, an agent can also triage findings and connect accounts. No tool changes your cloud.";
const SIGN_UP = "Sign up on the web, then connect an AWS account with a read-only role.";
const AWS_ONLY = "AWS only for now. The product is built to be provider-neutral.";
const NO_CHANGES = "None. OpsAgent connects read-only and never applies a fix.";
const NOT_DO_BASE = [
  "It never changes your cloud: no fixes, no remediation and no write access in this version.",
  "It covers AWS only for now.",
];

const DOCS = "https://docs.aws.amazon.com/devopsagent/latest/userguide";
const ABOUT = `${DOCS}/about-aws-devops-agent.html`;
const ACTIONS = `${DOCS}/working-with-devops-agent-working-with-directed-actions.html`;
const FAQS = "https://aws.amazon.com/devops-agent/faqs/";
const PRICING = "https://aws.amazon.com/devops-agent/pricing/";

const CLERIC_HOME = "https://cleric.ai/";
const CLERIC_PRICING = "https://cleric.ai/pricing";
const CLERIC_DOCS = "https://docs.cleric.ai/";
const CLERIC_FAQ = "https://docs.cleric.ai/reference/faq";
const CLERIC_INTEGRATIONS = "https://docs.cleric.ai/integrations/supported-integrations";

const SUPPORT_DOCS = "https://docs.aws.amazon.com/awssupport/latest/user";
const TA = `${SUPPORT_DOCS}/trusted-advisor.html`;
const TA_REF = `${SUPPORT_DOCS}/trusted-advisor-check-reference.html`;
const SH_DOC = "https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html";
const SH_PRICING = "https://aws.amazon.com/security-hub/pricing/";
const CONFIG_DOC = "https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html";
const SH_CSPM_PRICING = "https://aws.amazon.com/security-hub/cspm/pricing/";

const PROWLER_HOME = "https://prowler.com/";
const PROWLER_PRICING = "https://prowler.com/pricing";
const PROWLER_DOCS = "https://docs.prowler.com";
const PROWLER_AUTH = `${PROWLER_DOCS}/user-guide/providers/aws/authentication.md`;
const PROWLER_FIXER = `${PROWLER_DOCS}/user-guide/cli/tutorials/fixer.md`;
const PROWLER_SCHEDULE = `${PROWLER_DOCS}/user-guide/tutorials/prowler-scan-scheduling.md`;
const PROWLER_MCP = `${PROWLER_DOCS}/getting-started/products/prowler-mcp.md`;

const IAN_HOME = "https://iancloud.ai/";
const IAN_PRICING = "https://iancloud.ai/pricing";

const BS_HOME = "https://betterstack.com/";
const BS_PRICING = "https://betterstack.com/pricing";

const CT_HOME = "https://cloudthinker.io/";
const CT_PRICING = "https://cloudthinker.io/pricing";

const IDV_HOME = "https://instadevops.com/";

const AIK_HOME = "https://www.aikido.dev/";
const AIK_PRICING = "https://www.aikido.dev/pricing";

const ROB_HOME = "https://home.robusta.dev/";
const ROB_PRICING = "https://home.robusta.dev/pricing";

const NB_HOME = "https://neubird.ai/";
const NB_PRICING = "https://neubird.ai/pricing";

const CHK_HOME = "https://www.checklyhq.com/";
const CHK_PRICING = "https://www.checklyhq.com/pricing/";

const DD_PRICING = "https://www.datadoghq.com/pricing/";
const DD_AWS = "https://docs.datadoghq.com/integrations/amazon_web_services/";
const DD_MCP = "https://www.datadoghq.com/product/ai/mcp-server/";

export const COMPARE: CompareEntry[] = [
  {
    slug: "aws-devops-agent",
    name: "AWS DevOps Agent",
    title: "AWS DevOps Agent vs OpsAgent: checks and pricing",
    description:
      "AWS DevOps Agent investigates incidents and bills per agent-second. OpsAgent checks your AWS account read-only every night for a flat monthly price.",
    asOf: "2026-11-24",
    rows: [
      {
        label: "What it does",
        them: "Starts investigating when an alert or support ticket arrives, correlates telemetry, code and deployment data to find the root cause, proposes mitigation steps, and recommends changes to stop repeat incidents.",
        opsagent: WHAT_IT_DOES,
        sourceUrl: ABOUT,
      },
      {
        label: "Who it is for",
        them: "AWS describes an always-available teammate that spans software change and operations across AWS, multicloud and on-prem environments. Administrators set it up; on-call engineers or SREs work with it in its web app.",
        opsagent: "Small engineering teams on AWS with no dedicated ops or SRE person. The buyer is the CTO or lead developer.",
        sourceUrl: FAQS,
      },
      {
        label: "How you get it",
        them: "You need an AWS account. An administrator sets it up in the AWS Management Console by creating an Agent Space that defines what the agent can reach.",
        opsagent: SIGN_UP,
        sourceUrl: FAQS,
      },
      {
        label: "Price",
        them: "Pay as you go at US$0.0083 per agent-second, billed for investigations, evaluations and on-demand tasks, with no upfront commitment. AWS lists a free trial and monthly credits for some AWS Support plans. Connected AWS services, such as CloudWatch Logs Insights queries, bill separately. See AWS's pricing page for the current terms.",
        opsagent: PRICE,
        sourceUrl: PRICING,
      },
      {
        label: "Clouds",
        them: "AWS. Azure resources connect through Microsoft Entra ID, and on-premises systems through observability integrations or private MCP servers.",
        opsagent: AWS_ONLY,
        sourceUrl: FAQS,
      },
      {
        label: "Changes to your cloud",
        them: "Read-only actions by default. Directed actions that create or modify resources are off until you opt in, need an operator's approval for each action, and exclude deleting resources.",
        opsagent: NO_CHANGES,
        sourceUrl: ACTIONS,
      },
      {
        label: "Security reviews",
        them: "AWS calls DevOps Agent and AWS Security Agent different but complementary: Security Agent covers threat modeling, penetration testing and security reviews.",
        opsagent: "Checks your running account for exposure, IAM hygiene, backups, certificates, logging and cost.",
        sourceUrl: FAQS,
      },
      {
        label: "Use from AI agents",
        them: "Can be reached over MCP, ACP and A2A, and connects to private or remote MCP servers.",
        opsagent: AI_AGENTS,
        sourceUrl: ABOUT,
      },
      {
        label: "Where AWS DevOps Agent fits better",
        them: "When something is broken now. It works across tools such as CloudWatch, Datadog, GitHub, PagerDuty and Slack to investigate the incident and propose mitigation steps.",
        opsagent: "OpsAgent does not investigate live incidents or read your logs and traces to find a root cause.",
        sourceUrl: ABOUT,
      },
    ],
    notDo: [
      ...NOT_DO_BASE,
      "It does not investigate incidents as they happen or find a root cause from your logs and traces.",
      "It does not page you, run on-call schedules or store logs and metrics.",
      "It does not review code changes before release.",
    ],
  },
  {
    slug: "cleric",
    name: "Cleric",
    title: "Cleric vs OpsAgent: AI SRE pricing and AWS checks",
    description:
      "Cleric investigates alerts and checks releases, priced in credits. OpsAgent checks your AWS account read-only every night for a flat monthly price.",
    asOf: "2026-11-24",
    rows: [
      {
        label: "What it does",
        them: "An AI SRE that investigates production issues. When an alert fires or you ask, it queries logs, metrics and system state to find root causes and recommend solutions.",
        opsagent: WHAT_IT_DOES,
        sourceUrl: CLERIC_DOCS,
      },
      {
        label: "How it starts",
        them: "An Issue starts from an alert, a scheduled monitor (Pro and above) or a failed deploy. For up to 14 days after a change deploys, it also watches for regressions. You can chat with it in Slack, Microsoft Teams or its web app.",
        opsagent: "On a schedule: a full scan every night, and urgent exposures every 15 minutes. It needs no alert or deploy to start.",
        sourceUrl: CLERIC_PRICING,
      },
      {
        label: "Clouds and tools",
        them: "Connects to your existing tools. Its docs list AWS, Google Cloud, Kubernetes, Datadog, Grafana, Prometheus, PagerDuty, GitHub and others. For AWS you create an IAM role from a trust policy Cleric gives you, and Cleric assumes it with temporary credentials.",
        opsagent: AWS_ONLY,
        sourceUrl: CLERIC_INTEGRATIONS,
      },
      {
        label: "How you get it",
        them: "You add integrations yourself in its web app, or have a coding agent add them over MCP. Slack is its primary way to interact with Cleric; Microsoft Teams is also supported.",
        opsagent: SIGN_UP,
        sourceUrl: CLERIC_INTEGRATIONS,
      },
      {
        label: "Price",
        them: "Credits cost $0.50 each. Plans per month, with annual billing also offered: Team $700 for 1,400 credits, Pro $1,500 for 3,000 credits, Scale $3,000 for 6,000 credits. Enterprise is custom and billed annually. Verifying one production change costs 2 credits ($1) and investigating one Issue costs 10 credits ($5). Users are unlimited. A trial gives 1,000 evaluation credits after approval, with no time limit. When credits run out, new work pauses until the next credit release, unless you buy more credits or turn on overage.",
        opsagent: PRICE,
        sourceUrl: CLERIC_PRICING,
      },
      {
        label: "Changes to your cloud",
        them: "It primarily investigates using read-only access. Its GitHub integration has write permissions by default, so it can create branches, open pull requests and file issues. Cleric says it is instructed that it cannot merge pull requests, and recommends branch protection on your default branch.",
        opsagent: NO_CHANGES,
        sourceUrl: CLERIC_FAQ,
      },
      {
        label: "Use from AI agents",
        them: "You can use Cleric from Claude Code, Cursor and other MCP clients to search its knowledge or start an investigation. It can also connect to your MCP servers to use their tools and data. MCP access is on every plan.",
        opsagent: AI_AGENTS,
        sourceUrl: CLERIC_PRICING,
      },
      {
        label: "Where Cleric fits better",
        them: "When something is broken, or a release may have broken it. It brings the cause, the evidence and a fix pull request to review, then checks that the issue is resolved after the fix deploys.",
        opsagent: "OpsAgent does not investigate live incidents, read your logs and traces to find a root cause, open pull requests or watch releases.",
        sourceUrl: CLERIC_HOME,
      },
    ],
    notDo: [
      ...NOT_DO_BASE,
      "It does not investigate incidents as they happen or find a root cause from your logs and traces.",
      "It does not open pull requests or watch your releases for regressions.",
      "It does not page you, run on-call schedules or store logs and metrics.",
      "It does not review code changes before release.",
    ],
  },
  {
    slug: "trusted-advisor-security-hub",
    name: "AWS Trusted Advisor and Security Hub",
    title: "AWS Security Hub, Config and Trusted Advisor vs OpsAgent",
    heading: "OpsAgent, or doing it yourself with AWS Trusted Advisor and Security Hub",
    description:
      "Doing it yourself with AWS Trusted Advisor, Security Hub and Config: which checks AWS Support plans unlock, how each is priced, and where OpsAgent differs.",
    asOf: "2026-11-24",
    rows: [
      {
        label: "What Trusted Advisor does",
        them: "Inspects your AWS environment and recommends ways to save money, improve availability and performance, or help close security gaps.",
        opsagent: WHAT_IT_DOES,
        sourceUrl: TA,
      },
      {
        label: "What Security Hub does",
        them: "Security Hub CSPM runs checks against security standards, including AWS Foundational Security Best Practices, CIS, PCI DSS and NIST, and generates control findings. It also receives findings from services such as GuardDuty, Inspector and Macie, so you see them in one place.",
        opsagent: "OpsAgent runs its own eleven checks. It does not score your account against CIS, PCI DSS or NIST, and it does not take in other tools' findings.",
        sourceUrl: SH_DOC,
      },
      {
        label: "What AWS Config does",
        them: "Records how your resources are configured and how they were configured in the past, so you can see what changed and when. Config rules evaluate those settings and flag a resource as noncompliant when it breaks a rule, continuously as resources are created, changed or deleted. Conformance packs bundle rules, and Config can remediate what it flags. It needs an S3 bucket, an SNS topic and a role to run.",
        opsagent: "OpsAgent keeps no configuration history and does not evaluate rules you write. It reads the account at a point in time, checks it against eleven fixed checks, and reports what it found.",
        sourceUrl: CONFIG_DOC,
      },
      {
        label: "Trusted Advisor checks on Basic or Developer Support",
        them: "With Basic Support or Developer Support, the console shows all Service limits checks and six more: Amazon EBS public snapshots, Amazon RDS public snapshots, Amazon S3 bucket permissions, MFA on the root account, security groups with specific ports unrestricted, and AWS STS global endpoint usage.",
        opsagent: "Eleven checks run nightly on each connected account whose read role is on the current template. They cover public snapshots and buckets, open admin and database ports, root MFA, access keys, backups, certificates, logging, encryption, instance hardening, idle resources, GPUs and IAM role trust policies.",
        sourceUrl: TA_REF,
      },
      {
        label: "Trusted Advisor checks with Business Support+, Enterprise Support or Unified Operations",
        them: "The full set of Trusted Advisor checks, and its API, come with Business Support+, Enterprise Support or Unified Operations. Basic Support has no automatic check updates: you refresh Security checks by hand. AWS lists Business Support+, which adds 24/7 access to AWS experts, at a $29 a month minimum per account. AWS says Developer Support and Business Support will be discontinued on January 1, 2027.",
        opsagent: "OpsAgent does not depend on your AWS Support plan. The flat price below covers all eleven checks. AWS bills about a cent per Cost Explorer request, and a small number are made per scan, plus the CloudWatch reads.",
        sourceUrl: TA,
      },
      {
        label: "How you get it",
        them: "You enable Security Hub CSPM in each AWS Region you want covered: it only processes findings in the Region where you enabled it, and full CIS AWS Foundations Benchmark coverage needs every supported Region. Most control findings also need AWS Config switched on and recording resources.",
        opsagent: SIGN_UP,
        sourceUrl: SH_DOC,
      },
      {
        label: "Price",
        them: "Security Hub Essentials plan: billed per resource unit per month, pro-rated for the time resources are monitored. One EC2 instance is one unit, 12 Lambda functions are one unit, 18 container images are one unit and 125 IAM users or roles are one unit. AWS's pricing examples, for one Region in US East (N. Virginia), use $3.75 per resource unit. The plan includes Security Hub CSPM and the AWS Config service-linked recorder. There is a 30-day free trial.",
        opsagent: PRICE,
        sourceUrl: SH_PRICING,
      },
      {
        label: "Security Hub CSPM price",
        them: "Security Hub CSPM on its own is priced on security checks, finding ingestion events and automation rule evaluations. Its examples price the first 100,000 checks a month at $0.0010 per security check. Findings from its own security checks are not charged for ingestion. AWS Config configuration items are priced separately; Config rules that Security Hub CSPM turns on are not charged. There is a 30-day free trial.",
        opsagent: "Flat per cloud account, whatever the number of findings.",
        sourceUrl: SH_CSPM_PRICING,
      },
      {
        label: "Changes to your cloud",
        them: "Automation rules modify or suppress findings. Through Amazon EventBridge you can define custom actions, such as sending findings to a ticketing system or to an automated remediation system.",
        opsagent: NO_CHANGES,
        sourceUrl: SH_DOC,
      },
      {
        label: "Use from AI agents",
        them: "Security Hub CSPM has a console, an API, the AWS CLI and SDKs.",
        opsagent: AI_AGENTS,
        sourceUrl: SH_DOC,
      },
      {
        label: "Where doing it yourself fits better",
        them: "When you need to assess your account against a named standard such as CIS, PCI DSS or NIST, or bring findings from other AWS security services and partner products into one view across accounts.",
        opsagent: "OpsAgent does not assess against those standards or take in other tools' findings. It lists each AWS account separately.",
        sourceUrl: SH_DOC,
      },
    ],
    notDo: [
      ...NOT_DO_BASE,
      "It does not assess your account against CIS, PCI DSS or NIST.",
      "It does not take in findings from other security tools.",
      "It does not roll findings up across accounts; each AWS account is listed separately.",
    ],
  },  {
    slug: "prowler",
    name: "Prowler",
    title: "Prowler vs OpsAgent: AWS scanning and pricing",
    description:
      "Prowler is open source and covers many clouds and compliance frameworks. OpsAgent is a hosted, read-only nightly AWS check with a next step per finding.",
    asOf: "2026-11-28",
    rows: [
      {
        label: "What it does",
        them: "Describes itself as the world's most widely used open-source cloud security platform. Its homepage claims 2,500+ open checks across 34 providers, mapped to 100+ compliance frameworks.",
        opsagent: WHAT_IT_DOES,
        sourceUrl: PROWLER_HOME,
      },
      {
        label: "How you get it",
        them: "Open Source, Prowler Cloud and Private Cloud run the same engine. Open Source is free under Apache-2.0 and you run it yourself on a laptop, in CI/CD, on Kubernetes or on a local server. Prowler Cloud is hosted by Prowler, with auto-scaling scans.",
        opsagent: SIGN_UP,
        sourceUrl: PROWLER_PRICING,
      },
      {
        label: "Price",
        them: "Prowler Cloud costs $99 per cloud account per month, or $79 billed annually, with 50,000 resources included, pooled across your tenant. A cloud account is an AWS account, Google Cloud project, Azure subscription, GitHub repository or Microsoft 365 tenant. The free trial runs 7 days with no credit card.",
        opsagent: PRICE,
        sourceUrl: PROWLER_PRICING,
      },
      {
        label: "Clouds",
        them: "Its docs list official support for AWS, Azure, Google Cloud, Alibaba Cloud, Cloudflare, OpenStack and Oracle Cloud. Its homepage counts 34 providers, including AI and SaaS services.",
        opsagent: AWS_ONLY,
        sourceUrl: PROWLER_DOCS,
      },
      {
        label: "AWS access",
        them: "Attach the AWS managed policies SecurityAudit and ViewOnlyAccess to the user or role. For certain checks, additional read-only permissions are required.",
        opsagent: "A read-only role that allows only the AWS actions its checks call. No write access.",
        sourceUrl: PROWLER_AUTH,
      },
      {
        label: "Changes to your cloud",
        them: "Cloud scans use read-only access. Prowler Realtime applies fixes only when you enable automatic remediation and configure a dedicated role. The Autonomous Fixer opens a pull request, on paid plans.",
        opsagent: NO_CHANGES,
        sourceUrl: PROWLER_HOME,
      },
      {
        label: "Fixing findings from the command line",
        them: "The open-source CLI can fix some of the failed findings it identifies, when you run it with a fixer option. Its example applies s3:PutAccountPublicAccessBlock.",
        opsagent: "OpsAgent gives the console path and CLI command as the next step. You run it, or not.",
        sourceUrl: PROWLER_FIXER,
      },
      {
        label: "Standards",
        them: "Maps results to compliance frameworks, naming CIS, SOC 2, ISO 27001, PCI DSS and NIS2.",
        opsagent: "Does not assess your account against named standards.",
        sourceUrl: PROWLER_HOME,
      },
      {
        label: "How often it scans",
        them: "In Prowler Cloud with a subscription, you schedule scans daily, every 48 hours, weekly or monthly. The scan time is on the hour.",
        opsagent: "A full scan every night at a time you choose, and urgent exposures every 15 minutes.",
        sourceUrl: PROWLER_SCHEDULE,
      },
      {
        label: "Use from AI agents",
        them: "A Cloud MCP server at mcp.prowler.com connects Claude, Cursor or any MCP client to Prowler Cloud. Its docs say the server is under active development.",
        opsagent: AI_AGENTS,
        sourceUrl: PROWLER_MCP,
      },
      {
        label: "Where Prowler fits better",
        them: "When you need more than AWS, a free self-hosted scanner, or results against compliance frameworks such as CIS, SOC 2 or PCI DSS. It also offers fixers.",
        opsagent: "OpsAgent is AWS only, hosted only and read-only. It does not assess against those frameworks or apply fixes.",
        sourceUrl: PROWLER_HOME,
      },
    ],
    notDo: [
      ...NOT_DO_BASE,
      "It does not assess your account against CIS, SOC 2, ISO 27001 or PCI DSS.",
      "It cannot be self-hosted; it is a hosted service.",
    ],
  },
  {
    slug: "ian-cloud",
    name: "IAN Cloud",
    title: "IAN Cloud alternative for small teams · OpsAgent",
    description:
      "IAN Cloud runs a five-agent DevOps team that acts on your cloud from $1,500 a month. OpsAgent checks AWS read-only every night for a flat price.",
    asOf: "2026-12-03",
    rows: [
      {
        label: "What it does",
        them: "A team of specialized AI agents that operates your cloud infrastructure: cost, security, incidents, deploys and resource ops. Five agents — cost, security, incident, deployment and resource ops — share context through its orchestration layer, Hermes.",
        opsagent: WHAT_IT_DOES,
        sourceUrl: IAN_HOME,
      },
      {
        label: "Who it is for",
        them: "A mid-market platform team of 3 to 8 engineers, which its page says replaces 2 to 4 platform engineers of labour.",
        opsagent: "Small engineering teams on AWS with no dedicated ops or SRE person. The buyer is the CTO or lead developer.",
        sourceUrl: IAN_HOME,
      },
      {
        label: "How you get it",
        them: "Install its Claude skill or CLI and bring your own AWS credentials for a read-only audit, with no signup. To let the agents act, you upgrade that role to its Operate tier.",
        opsagent: SIGN_UP,
        sourceUrl: IAN_HOME,
      },
      {
        label: "Price",
        them: "The audit is free at $0 with no signup and no card. Platform starts at $1,500 a month, self-serve and usage-based, and Managed starts at $5,000 a month with a named engineer. It also says it charges 50% of what it saves you on cloud costs, and nothing when there are no savings.",
        opsagent: PRICE,
        sourceUrl: IAN_PRICING,
      },
      {
        label: "Changes to your cloud",
        them: "On its Operate tier, reversible changes run automatically while irreversible or out-of-policy actions wait at an approval gate; its Administer tier always requires explicit human approval. Every material action is appended to an immutable audit trail.",
        opsagent: NO_CHANGES,
        sourceUrl: IAN_HOME,
      },
      {
        label: "Clouds",
        them: "AWS is live; Google Cloud, Azure and Kubernetes are described as on the roadmap.",
        opsagent: AWS_ONLY,
        sourceUrl: IAN_HOME,
      },
      {
        label: "Use from AI agents",
        them: "MCP-first: it is driven from Claude, Cursor, Claude Code or any MCP client, and its web app is for the audit trail and approvals rather than daily work.",
        opsagent: AI_AGENTS,
        sourceUrl: IAN_HOME,
      },
      {
        label: "Where IAN Cloud fits better",
        them: "When you want the work done, not only reported: it cleans up idle resources, remediates security exposure, triages incidents and runs deployments, under an approval gate and an audit trail.",
        opsagent: "OpsAgent does not apply fixes, run deployments or triage incidents. It reports what it found and leaves the change to you.",
        sourceUrl: IAN_HOME,
      },
    ],
    notDo: [
      ...NOT_DO_BASE,
      "It does not apply fixes, remediate findings, run deployments or triage incidents.",
      "It does not replace engineering labour or place a named engineer on your account.",
      "It does not store your logs and metrics or page you when something breaks.",
    ],
  },
  {
    slug: "better-stack",
    name: "Better Stack",
    title: "Better Stack alternative for small teams · OpsAgent",
    description:
      "Better Stack stores logs, metrics and traces and runs an AI SRE over them. OpsAgent checks your AWS account read-only every night for a flat price.",
    asOf: "2026-12-03",
    rows: [
      {
        label: "What it does",
        them: "An observability platform: logs, metrics, traces, error tracking, uptime monitoring, status pages and on-call. Its pricing page describes a Slack-native AI SRE agent that investigates incidents using your logs, metrics, traces, errors and web events, with agentic root cause analysis and AI dashboards.",
        opsagent: WHAT_IT_DOES,
        sourceUrl: BS_PRICING,
      },
      {
        label: "Who it is for",
        them: "Engineering teams that build and run software, from indie projects to public companies; a free tier covers personal projects, and its AI SRE is sold to teams already sending it telemetry.",
        opsagent: "Small engineering teams on AWS with no dedicated ops or SRE person. The buyer is the CTO or lead developer.",
        sourceUrl: BS_HOME,
      },
      {
        label: "How you get it",
        them: "Sign up and start for free, then send logs, metrics and traces to it. Kubernetes or Docker clusters connect with eBPF and no code changes, and incident management runs from Slack.",
        opsagent: SIGN_UP,
        sourceUrl: BS_HOME,
      },
      {
        label: "Price",
        them: "The personal tier is $0 a month with 10 monitors, 1 status page, 100,000 exceptions, 5,000 session replays, 3 GB of logs and traces kept 3 days, and 30 GB of metrics. Responder is $29 per license per month billed annually, $34 billed monthly, with unlimited phone call and SMS alerts. Observability bundles start at $25 a month billed yearly for 40 GB each of traces, logs and metrics in Europe. The AI SRE is consumption-based, billed per model token at its published rates; Claude Sonnet 5.5 is listed at $2.20 input and $11.00 output per million tokens.",
        opsagent: PRICE,
        sourceUrl: BS_PRICING,
      },
      {
        label: "What it watches",
        them: "Telemetry you send it, plus websites and endpoints it probes: uptime checks up to every 30 seconds, heartbeats for scheduled jobs, and your logs, metrics, traces and web events.",
        opsagent: "Your AWS account's configuration and state, through a read-only role: public snapshots and buckets, open ports, root MFA, access keys, backups, certificates, logging, encryption, idle resources and IAM trust policies.",
        sourceUrl: BS_PRICING,
      },
      {
        label: "Changes to your cloud",
        them: "Its AI SRE can create GitHub pull requests from what it finds. Its AI engineer product, listed as coming soon, would take read-only SSH access to servers when you opt in.",
        opsagent: NO_CHANGES,
        sourceUrl: BS_PRICING,
      },
      {
        label: "Use from AI agents",
        them: "Its observability is headless by design, with an API it says is built for Claude Code, Codex and OpenCode, and its logs and error tracking each list an MCP server.",
        opsagent: AI_AGENTS,
        sourceUrl: BS_HOME,
      },
      {
        label: "Where Better Stack fits better",
        them: "When the problem is in your own telemetry: reading logs and traces, catching exceptions, watching uptime and paging someone. It is where the incident shows up.",
        opsagent: "OpsAgent does not collect logs, metrics or traces, does not watch uptime and does not page anyone. It reports on the AWS account itself and sends its own urgent alert for a critical finding.",
        sourceUrl: BS_HOME,
      },
    ],
    notDo: [
      ...NOT_DO_BASE,
      "It does not collect logs, metrics or traces, and it is not an observability platform.",
      "It does not run uptime or endpoint monitoring, status pages or on-call schedules.",
      "It does not investigate incidents or find a root cause in your telemetry.",
    ],
  },
  {
    slug: "cloudthinker",
    name: "CloudThinker",
    title: "CloudThinker alternative for small teams · OpsAgent",
    description:
      "CloudThinker investigates production incidents across code, data and cost. OpsAgent checks your AWS account read-only every night for a flat price.",
    asOf: "2026-12-03",
    rows: [
      {
        label: "What it does",
        them: "Investigates issues across code, data, infrastructure and cost, shows the evidence, and proposes a fix that includes rollback steps. Specialist agents cover incidents, pull request review, security, cloud cost and routine tasks.",
        opsagent: WHAT_IT_DOES,
        sourceUrl: CT_HOME,
      },
      {
        label: "Who it is for",
        them: "Engineering teams investigating production issues, from banks and fintechs to startups. Team and above include unlimited members.",
        opsagent: "Small engineering teams on AWS with no dedicated ops or SRE person. The buyer is the CTO or lead developer.",
        sourceUrl: CT_PRICING,
      },
      {
        label: "How you get it",
        them: "Start free from its web app or book a demo, then connect your cloud, monitoring and ticketing tools. You can ask in Slack or Microsoft Teams, and a PagerDuty incident starts an investigation.",
        opsagent: SIGN_UP,
        sourceUrl: CT_HOME,
      },
      {
        label: "Price",
        them: "Free is $0 with 100 credits a day and 1 member. Team is $99 a month with 1,000 credits a month and unlimited members. Scale is $499 a month with 5,000 credits, SSO and SCIM, an audit log, your own model key and a 99.9% SLA. Enterprise is custom with self-hosting. Annual billing takes 20% off, and Team and Scale add pay-as-you-go against a monthly budget you set.",
        opsagent: PRICE,
        sourceUrl: CT_PRICING,
      },
      {
        label: "Changes to your cloud",
        them: "Read-only to start: agents begin with read-only access to the systems you connect, and you choose when to allow changes. Which changes need approval follows your policy, and the activity record shows what was proposed, approved, run and verified.",
        opsagent: NO_CHANGES,
        sourceUrl: CT_HOME,
      },
      {
        label: "Clouds and tools",
        them: "Connects AWS, Google Cloud, Azure, Kubernetes, GitHub and GitLab; Datadog, Prometheus, Grafana, New Relic and Dynatrace; and Jira, ServiceNow, Linear, PagerDuty, Slack and Microsoft Teams.",
        opsagent: AWS_ONLY,
        sourceUrl: CT_HOME,
      },
      {
        label: "Use from AI agents",
        them: "Work happens in Slack, Microsoft Teams and its web app, with a CLI for local tasks and BYOS to run file and shell work on your own machines.",
        opsagent: AI_AGENTS,
        sourceUrl: CT_HOME,
      },
      {
        label: "Where CloudThinker fits better",
        them: "When an incident has already happened and nobody can explain it: it pulls code, data, infrastructure and cost into one investigation, separates verified facts from hypotheses, and proposes a fix with rollback steps.",
        opsagent: "OpsAgent does not investigate live incidents or find a root cause across code and data. It checks the account on a schedule and reports what it found.",
        sourceUrl: CT_HOME,
      },
    ],
    notDo: [
      ...NOT_DO_BASE,
      "It does not investigate live incidents, correlate code and data, or propose fixes.",
      "It does not review pull requests, run agents on production or offer a CLI.",
      "It does not run your routine operations tasks or automate them.",
    ],
  },
  {
    slug: "instadevops",
    name: "InstaDevOps",
    title: "InstaDevOps alternative for small teams · OpsAgent",
    description:
      "InstaDevOps is a senior DevOps engineer on a $2,999 monthly retainer. OpsAgent is software that checks your AWS account read-only every night, from $99.",
    asOf: "2026-12-03",
    rows: [
      {
        label: "What it does",
        them: "DevOps as a Service: a senior DevOps engineer on a monthly retainer who builds and runs your AWS infrastructure, Kubernetes and delivery pipelines, covering architecture, cost optimisation, CI/CD, Terraform, monitoring and security.",
        opsagent: WHAT_IT_DOES,
        sourceUrl: IDV_HOME,
      },
      {
        label: "Who it is for",
        them: "Teams of roughly 5 to 50 people that need production-grade cloud infrastructure and are not ready to hire a full platform team.",
        opsagent: "Small engineering teams on AWS with no dedicated ops or SRE person. The buyer is the CTO or lead developer.",
        sourceUrl: IDV_HOME,
      },
      {
        label: "How you get it",
        them: "Book a free 15-minute call, agree the staffed support and maintenance scope, then queue requests. You can queue as many as you like and they are worked through one after another.",
        opsagent: SIGN_UP,
        sourceUrl: IDV_HOME,
      },
      {
        label: "Price",
        them: "$2,999 a month for Startup with one active request, $4,999 a month for Business with two. No hourly billing and no long-term lock-in: you can pause or resume, and unused days carry over. Small scoped tasks have a target of around 48 hours once work starts.",
        opsagent: PRICE,
        sourceUrl: IDV_HOME,
      },
      {
        label: "Changes to your cloud",
        them: "Its engineers change your infrastructure as the work: they set up clusters, write and change Terraform, and adjust the AWS environment you run on.",
        opsagent: NO_CHANGES,
        sourceUrl: IDV_HOME,
      },
      {
        label: "What you get",
        them: "Human delivery on AWS and cloud architecture, Kubernetes and containers, CI/CD and Terraform, and monitoring and security. Projects and website builds are separate engagements.",
        opsagent: "Eleven deterministic checks on the AWS account, a morning briefing and a weekly report. The work of deciding and making a change stays with your team.",
        sourceUrl: IDV_HOME,
      },
      {
        label: "Use from AI agents",
        them: "Work is requested through the service enquiry form, email or a call. The service is delivered by engineers, and its pages describe no agent or MCP interface.",
        opsagent: AI_AGENTS,
        sourceUrl: IDV_HOME,
      },
      {
        label: "Where InstaDevOps fits better",
        them: "When you want a person to own the infrastructure work: designing it, changing it, and being accountable when a delivery pipeline or cluster needs rebuilding.",
        opsagent: "OpsAgent does not design, change or own your infrastructure. It reports on the account and leaves every change to your team.",
        sourceUrl: IDV_HOME,
      },
    ],
    notDo: [
      ...NOT_DO_BASE,
      "It does not provide an engineer, a retainer or any human delivery.",
      "It does not design, build or change infrastructure, pipelines or clusters.",
      "It does not take requests, queue work or hand over project work.",
    ],
  },
  {
    slug: "aikido",
    name: "Aikido Security",
    title: "Aikido Security alternative for small teams · OpsAgent",
    description:
      "Aikido Security scans code, dependencies and cloud configuration and opens fix pull requests. OpsAgent checks your AWS account read-only nightly.",
    asOf: "2026-12-03",
    rows: [
      {
        label: "What it does",
        them: "Scans the code you build and the cloud it runs on: dependencies, static analysis, secrets, infrastructure as code, container images, virtual machines and cloud posture, plus pentesting and runtime and device protection. Its agents detect, fix, deploy and verify.",
        opsagent: WHAT_IT_DOES,
        sourceUrl: AIK_HOME,
      },
      {
        label: "Who it is for",
        them: "Developers, security teams and CISOs at companies that build software. It says it is trusted by 200,000 organisations.",
        opsagent: "Small engineering teams on AWS with no dedicated ops or SRE person. The buyer is the CTO or lead developer.",
        sourceUrl: AIK_HOME,
      },
      {
        label: "How you get it",
        them: "Sign up and connect a repository, with no credit card. The free plan has no time limit, and it says scan results appear in about 32 seconds.",
        opsagent: SIGN_UP,
        sourceUrl: AIK_HOME,
      },
      {
        label: "Price",
        them: "Developer is $0 free forever for 2 users, 10 repositories, 1 cloud account, 10 AI AutoFixes a month and a rescan every 3 days. Basic is $300 a month including 10 users, 100 repositories and 3 cloud accounts. Pro is $600 a month including 10 users, 200 repositories and 10 cloud accounts. Annual billing takes 10% off, and Advanced and Enterprise are quoted.",
        opsagent: PRICE,
        sourceUrl: AIK_PRICING,
      },
      {
        label: "Changes to your cloud",
        them: "It reads your repositories with read-only access and says it cannot and will not make changes to your codebase. Its agents fix through pull requests, and its own description of them adds a deploy step to staging and a verification step.",
        opsagent: NO_CHANGES,
        sourceUrl: AIK_HOME,
      },
      {
        label: "What it checks",
        them: "Your code and the artefacts built from it, plus cloud configuration: dependency and CVE exposure, static analysis findings, committed secrets, infrastructure as code, container images, virtual machines and misconfigurations. It also runs pentests against running applications.",
        opsagent: "Eleven deterministic checks against the running AWS account: public snapshots and buckets, open admin and database ports, root MFA, access keys, backups, certificates, logging, encryption, instance hardening, idle resources and IAM trust policies.",
        sourceUrl: AIK_HOME,
      },
      {
        label: "Use from AI agents",
        them: "Its plan comparison lists MCP, and it publishes pages written for agents that explain what Aikido is and how its enterprise governance works.",
        opsagent: AI_AGENTS,
        sourceUrl: AIK_PRICING,
      },
      {
        label: "Where Aikido Security fits better",
        them: "When the risk is in the code: vulnerable dependencies, secrets in a repository, a code vulnerability, or a pentest you need for a security questionnaire. It also covers developer devices and runtime attack blocking.",
        opsagent: "OpsAgent does not scan code, dependencies, secrets or container images, and it does not run pentests. It looks at the state of the AWS account and reports.",
        sourceUrl: AIK_HOME,
      },
    ],
    notDo: [
      ...NOT_DO_BASE,
      "It does not scan source code, dependencies, secrets, container images or infrastructure as code.",
      "It does not run pentests or protect developer devices.",
      "It does not open pull requests or fix anything you find.",
    ],
  },
  {
    slug: "robusta",
    name: "Robusta",
    title: "Robusta alternative for small teams · OpsAgent",
    description:
      "Robusta groups alerts and investigates incidents with an AI agent, on a quote. OpsAgent checks your AWS account read-only every night for a flat price.",
    asOf: "2026-12-03",
    rows: [
      {
        label: "What it does",
        them: "Groups duplicate alerts into incidents, then investigates each one with an AI agent called Holmes: root cause, blast radius and fixes, escalating to a person only when it has to. It says it remembers what it learned, so the next incident starts from an answer.",
        opsagent: WHAT_IT_DOES,
        sourceUrl: ROB_HOME,
      },
      {
        label: "Who it is for",
        them: "Teams already running alerting and incident tools, including incident.io, PagerDuty, FireHydrant and Rootly, across Kubernetes, virtual machines and legacy monitoring.",
        opsagent: "Small engineering teams on AWS with no dedicated ops or SRE person. The buyer is the CTO or lead developer.",
        sourceUrl: ROB_HOME,
      },
      {
        label: "How you get it",
        them: "Try it, or book a call and describe your infrastructure. It runs as SaaS, in your own VPC, or fully self-hosted with your own model key. Alerts arrive by webhook, HTTP API or MCP event.",
        opsagent: SIGN_UP,
        sourceUrl: ROB_HOME,
      },
      {
        label: "Price",
        them: "A quote, after you tell it your team size and infrastructure. It describes charging once per incident rather than once per duplicate alert, and says its bill scales with unique problems. The $2.50 per investigation shown in its calculator is a benchmark for building your own AI SRE, not a list price.",
        opsagent: PRICE,
        sourceUrl: ROB_PRICING,
      },
      {
        label: "Changes to your cloud",
        them: "Read-only by default, enforced through IAM roles and RBAC. Write access for auto-remediation is opt-in only, and every query and conclusion is logged and replayable.",
        opsagent: NO_CHANGES,
        sourceUrl: ROB_HOME,
      },
      {
        label: "What it looks at",
        them: "Whatever your tools send and whatever Holmes can reach: alert payloads, Kubernetes and OpenShift, cloud monitoring, Datadog, Prometheus, Loki, databases and ticketing, through native integrations, any MCP server or any HTTP API.",
        opsagent: "The AWS account itself, through a read-only role: eleven deterministic checks on exposure, IAM, backups, certificates, logging, encryption, idle resources and cost.",
        sourceUrl: ROB_HOME,
      },
      {
        label: "Use from AI agents",
        them: "MCP is a first-class input and output: any MCP server can feed Holmes during an investigation, and any MCP event can open one.",
        opsagent: AI_AGENTS,
        sourceUrl: ROB_HOME,
      },
      {
        label: "Where Robusta fits better",
        them: "When your problem is alert noise: too many alerts, too few people, and an incident that needs a root cause now. It also fits teams that must self-host the agent or bring their own model key.",
        opsagent: "OpsAgent does not group alerts, investigate incidents or find a root cause. It runs its checks on a schedule and reports what it found.",
        sourceUrl: ROB_HOME,
      },
    ],
    notDo: [
      ...NOT_DO_BASE,
      "It does not group alerts, investigate incidents or find a root cause.",
      "It does not ingest logs, metrics or traces, or replace alerting tools.",
      "It cannot be self-hosted and does not take your own model key.",
    ],
  },
  {
    slug: "neubird",
    name: "NeuBird",
    title: "NeuBird alternative for small teams · OpsAgent",
    description:
      "NeuBird investigates every alert with an AI SRE, sold in credits on enterprise plans. OpsAgent checks your AWS account read-only every night, from $99.",
    asOf: "2026-12-03",
    rows: [
      {
        label: "What it does",
        them: "Investigates every alert across your stack, gives the root cause and a staged fix for an engineer to approve, and keeps operating between incidents. It says root cause lands in under five minutes at 94% accuracy, and that it groups and filters alerts before anyone is paged.",
        opsagent: WHAT_IT_DOES,
        sourceUrl: NB_HOME,
      },
      {
        label: "Who it is for",
        them: "Teams running production at scale, with enterprise pricing and unlimited users and projects. Its customers include banks, retailers and large software companies.",
        opsagent: "Small engineering teams on AWS with no dedicated ops or SRE person. The buyer is the CTO or lead developer.",
        sourceUrl: NB_PRICING,
      },
      {
        label: "How you get it",
        them: "Book a demo or start a 14-day trial, then connect sources: it lists 50 or more integrations. It deploys as SaaS or inside your own VPC or VNET.",
        opsagent: SIGN_UP,
        sourceUrl: NB_PRICING,
      },
      {
        label: "Price",
        them: "Enterprise pricing, quoted. You buy credits for investigations rather than data: unlimited alerts are included in every plan, with no ingest or storage fees. Its examples put roughly 1,000 alerts a month at about 100 credits and 10,000 at about 1,000; triage is included and an investigation run costs one credit.",
        opsagent: PRICE,
        sourceUrl: NB_PRICING,
      },
      {
        label: "Changes to your cloud",
        them: "It starts read-only. Three policy gates govern anything more: Suggest observes and proposes, Recommend presents a root cause and a staged fix, and Act executes through your own tooling only after a person approves, with the approval on the audit trail.",
        opsagent: NO_CHANGES,
        sourceUrl: NB_HOME,
      },
      {
        label: "What it looks at",
        them: "Your telemetry where it already lives, through those integrations, and it keeps conclusions rather than your logs, metrics and traces.",
        opsagent: "The AWS account itself, through a read-only role: eleven deterministic checks on exposure, IAM, backups, certificates, logging, encryption, idle resources and cost.",
        sourceUrl: NB_HOME,
      },
      {
        label: "Use from AI agents",
        them: "Its enterprise plan lists MCP access, and its own examples include a coding agent driving a read-only MCP session as one of the consumers of an investigation.",
        opsagent: AI_AGENTS,
        sourceUrl: NB_PRICING,
      },
      {
        label: "Where NeuBird fits better",
        them: "When production is large enough that alert volume itself is the problem, and you want a governed agent that can act after approval, with an audit trail your leadership can read.",
        opsagent: "OpsAgent does not investigate incidents, act on production or keep an institutional memory of past failures. It runs its checks on a schedule and reports.",
        sourceUrl: NB_HOME,
      },
    ],
    notDo: [
      ...NOT_DO_BASE,
      "It does not investigate incidents or correlate telemetry to a root cause.",
      "It does not act on production, with or without approval, or keep an incident memory.",
      "It does not buy credits, quote enterprise plans or run in your own VPC.",
    ],
  },
  {
    slug: "checkly",
    name: "Checkly",
    title: "Checkly alternative for small teams · OpsAgent",
    description:
      "Checkly watches your pages and APIs from outside, from $29 a month per module. OpsAgent checks your AWS account read-only every night for a flat price.",
    asOf: "2026-12-03",
    rows: [
      {
        label: "What it does",
        them: "Runs scheduled checks against your site, APIs and user journeys from outside your network, alerts you when one fails, and offers AI root cause analysis on the failure. It also publishes status pages and keeps OpenTelemetry traces.",
        opsagent: WHAT_IT_DOES,
        sourceUrl: CHK_HOME,
      },
      {
        label: "Who it is for",
        them: "Developers and their agents, monitoring as code. It says plainly that it is not an APM or a log aggregator: it watches the application the way a customer does.",
        opsagent: "Small engineering teams on AWS with no dedicated ops or SRE person. The buyer is the CTO or lead developer.",
        sourceUrl: CHK_HOME,
      },
      {
        label: "How you get it",
        them: "Sign up free with no card, run its setup from the command line, then deploy checks to 22 or more locations. Checks can live in your repository as TypeScript or JavaScript.",
        opsagent: SIGN_UP,
        sourceUrl: CHK_HOME,
      },
      {
        label: "Price",
        them: "Three modules priced separately. Hobby is $0. Starter is $29 a month for Detect, $12 for Communicate and $19 for Resolve, or $24, $9 and $12 billed annually, with 3 users, 50 monitors, 3,000 browser runs and 50 AI root cause analyses. Team is $80, $34 and $49 monthly, with 10 users, 75 monitors, 12,000 browser runs and 150 analyses. Enterprise is quoted, and annual billing saves about 20%.",
        opsagent: PRICE,
        sourceUrl: CHK_PRICING,
      },
      {
        label: "Changes to your cloud",
        them: "It installs nothing in your infrastructure and tests from outside, the way a customer would. Its write protection guards changes to your monitoring configuration: a write through its CLI returns a confirmation prompt an agent has to answer explicitly.",
        opsagent: NO_CHANGES,
        sourceUrl: CHK_HOME,
      },
      {
        label: "What it watches",
        them: "The paths a user takes: URLs, TCP ports, DNS, APIs and multi-step browser journeys, cron heartbeats, and certificate expiry. It reports what a customer would experience, not what the account's configuration is.",
        opsagent: "The AWS account's configuration and state, through a read-only role: public snapshots and buckets, open ports, root MFA, access keys, backups, certificates, logging, encryption, idle resources and IAM trust policies.",
        sourceUrl: CHK_PRICING,
      },
      {
        label: "Use from AI agents",
        them: "Built for agents: an MCP server over Streamable HTTP, installable agent skills, and a CLI whose write commands must be confirmed before they run.",
        opsagent: AI_AGENTS,
        sourceUrl: CHK_HOME,
      },
      {
        label: "Where Checkly fits better",
        them: "When you need to know whether the product works right now, from where your customers are: a login flow, a checkout, an endpoint, a cron that stopped calling in. It also gives you a status page during the incident.",
        opsagent: "OpsAgent does not test your pages, APIs or user journeys, and it does not publish a status page. It checks the AWS account on a schedule and reports what it found.",
        sourceUrl: CHK_HOME,
      },
    ],
    notDo: [
      ...NOT_DO_BASE,
      "It does not run uptime, synthetic or API checks against your site.",
      "It does not publish status pages or notify your customers.",
      "It does not monitor cron jobs or heartbeats, or analyse failing checks.",
    ],
  },
  {
    slug: "datadog",
    name: "Datadog",
    title: "Datadog for AWS monitoring, or OpsAgent",
    heading: "OpsAgent, or Datadog for watching an AWS account",
    description:
      "Datadog monitors hosts from $15 a host a month and reads your cloud read-only. OpsAgent checks your AWS account read-only every night for a flat price.",
    asOf: "2026-12-03",
    rows: [
      {
        label: "What it does",
        them: "A monitoring and security platform: infrastructure metrics, logs, traces, application performance, cloud security, synthetic checks and incident tooling, with AI investigations from its Bits products. Its pricing page lists more than 1,000 integrations.",
        opsagent: WHAT_IT_DOES,
        sourceUrl: DD_PRICING,
      },
      {
        label: "Who it is for",
        them: "Teams standardising monitoring across services and clouds, billed per host. Datadog prices infrastructure per host, with containers included in allotments rather than billed separately.",
        opsagent: "Small engineering teams on AWS with no dedicated ops or SRE person. The buyer is the CTO or lead developer.",
        sourceUrl: DD_PRICING,
      },
      {
        label: "How you get it",
        them: "Start a free trial, connect each AWS account through a CloudFormation stack that creates an integration role, and install an Agent on hosts and functions where you want workload-level data.",
        opsagent: SIGN_UP,
        sourceUrl: DD_AWS,
      },
      {
        label: "Price",
        them: "Infrastructure Pro starts at $15 per host a month billed annually, $18 on demand; Enterprise is $23, or $27 on demand; DevSecOps Pro is $22. Basic is quoted. Its AI work runs on AI credits, from $500 for 500 credits a month, $1.30 per credit on demand, with an autonomous investigation listed at about 2.5 credits.",
        opsagent: PRICE,
        sourceUrl: DD_PRICING,
      },
      {
        label: "Changes to your cloud",
        them: "It collects resource information by making read-only API calls to your AWS account, and its docs say all AWS write actions run inside your own account through the role its CloudFormation stack creates, with no persistent write credentials held by Datadog. That role still carries a few write permissions the integration needs, such as log subscription filters and bucket notification settings.",
        opsagent: NO_CHANGES,
        sourceUrl: DD_AWS,
      },
      {
        label: "What it watches",
        them: "Telemetry: host and cloud metrics with 15 months of retention, logs, traces, application performance and security signals, for whatever you connect and instrument.",
        opsagent: "The AWS account's configuration and state, through a read-only role: public snapshots and buckets, open ports, root MFA, access keys, backups, certificates, logging, encryption, idle resources and IAM trust policies.",
        sourceUrl: DD_PRICING,
      },
      {
        label: "Use from AI agents",
        them: "It publishes an MCP server and a command line tool so assistants can query and act on Datadog data within your existing roles and audit trail.",
        opsagent: AI_AGENTS,
        sourceUrl: DD_MCP,
      },
      {
        label: "Where Datadog fits better",
        them: "When you need one place for metrics, logs, traces, dashboards and incident tooling across many services, or when you have already instrumented your workloads and want to keep that context.",
        opsagent: "OpsAgent does not collect logs, metrics or traces, run dashboards or investigate incidents. It runs its checks on the account and reports what it found.",
        sourceUrl: DD_PRICING,
      },
    ],
    notDo: [
      ...NOT_DO_BASE,
      "It does not collect logs, metrics or traces, or host dashboards and traces.",
      "It does not instrument workloads, install an agent or monitor hosts.",
      "It does not investigate incidents or price per host.",
    ],
  },
];
