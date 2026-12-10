import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { FeaturePage, FeatureSection } from "@/components/marketing/FeaturePage";
import { longDate } from "@/components/marketing/CompareView";
import * as I from "@/components/marketing/landing-icons";
import "../../landing.css";

// The date the AWS docs below were read. Every sentence about AWS carries the docs page it comes from.
const AS_OF = "2026-12-10";

const ASFF_RESOURCES = "https://docs.aws.amazon.com/securityhub/latest/userguide/asff-resources.html";
const GET_FINDINGS = "https://docs.aws.amazon.com/cli/latest/reference/securityhub/get-findings.html";
const RULE_DETAILS = "https://docs.aws.amazon.com/cli/latest/reference/configservice/get-compliance-details-by-config-rule.html";
const HISTORY = "https://docs.aws.amazon.com/cli/latest/reference/configservice/get-resource-config-history.html";
const RECORDER = "https://docs.aws.amazon.com/cli/latest/reference/configservice/describe-configuration-recorders.html";
const ADVANCED = "https://docs.aws.amazon.com/config/latest/developerguide/querying-AWS-resources.html";
const SELECT = "https://docs.aws.amazon.com/cli/latest/reference/configservice/select-resource-config.html";
const LOOKUP = "https://docs.aws.amazon.com/cli/latest/reference/cloudtrail/lookup-events.html";
const TRAIL = "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html";
const TEMPLATE = "https://github.com/OpsAgentDev/aws-read-only-checks/blob/main/policy/opsagent-read-role-v4.yaml";

export const metadata: Metadata = {
  title: "Trace a cloud posture finding to its resource and change · OpsAgent",
  description:
    "How to find which resource triggered an AWS posture finding, what its setting was before, and who changed it, with Security Hub, Config and CloudTrail.",
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      headline: "How to trace a cloud posture finding to the resource and the change behind it",
      description: "Read the resource out of a finding, see which resources fail its rule, read the resource's configuration history and find who changed it.",
      datePublished: AS_OF,
      dateModified: AS_OF,
      author: { "@type": "Organization", name: "OpsAgent", url: "https://opsagent.dev" },
      publisher: { "@type": "Organization", name: "OpsAgent", url: "https://opsagent.dev" },
      mainEntityOfPage: "https://opsagent.dev/docs/trace-a-posture-finding",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Docs", item: "https://opsagent.dev/docs/trace-a-posture-finding" },
        { "@type": "ListItem", position: 2, name: "Trace a posture finding" },
      ],
    },
  ],
};

const Source = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} rel="noopener noreferrer" target="_blank">{children}</a>
);

const Command = ({ text }: { text: string }) => (
  <div className="code-panel">
    <div className="code-panel-head"><span>Run this</span></div>
    <pre><code>{text}</code></pre>
  </div>
);

export default function TraceAPostureFinding() {
  return (
    <FeaturePage
      slug="trace-a-posture-finding"
      kicker="Guide"
      title="How to trace a cloud posture finding to the resource and the change behind it"
      lead="A finding often gives you a rule name and little else. You need the resource, the setting that tripped the rule, and whether someone changed it. Here is where each one lives in AWS."
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <p className="compare-asof">AWS details read from the AWS docs on {longDate(AS_OF)}. Each one links to its page.</p>

      <FeatureSection Icon={I.FlagIcon} title="Get three things out of the finding">
        <p>
          Whatever tool raised it, read three things from the finding before you open anything else: the resource&apos;s ID
          or ARN, its Region and account, and the rule or control ID. If the tool shows only a rule name, you can still
          find the resource in the next step.
        </p>
        <p>
          In AWS Security Hub, a finding carries a Resources array, up to 32 resources, each with a type, an ID and a
          Region. <Source href={ASFF_RESOURCES}>AWS docs</Source>{" "}
          <Source href={GET_FINDINGS}>AWS CLI reference</Source> To print them for one finding:
        </p>
        <Command
          text={`aws securityhub get-findings \\
  --filters '{"Id":[{"Value":"FINDING_ID","Comparison":"EQUALS"}]}' \\
  --query 'Findings[].Resources[].[Type,Id,Region]'`}
        />
      </FeatureSection>

      <FeatureSection Icon={I.CheckIcon} title="See which resources fail the rule">
        <p>
          If the finding comes from an AWS Config rule, ask Config for that rule&apos;s evaluation results. They list which
          resources the rule evaluated, when each was last evaluated, and whether each one complies.{" "}
          <Source href={RULE_DETAILS}>AWS docs</Source>
        </p>
        <Command
          text={`aws configservice get-compliance-details-by-config-rule \\
  --config-rule-name RULE_NAME --compliance-types NON_COMPLIANT`}
        />
      </FeatureSection>

      <FeatureSection Icon={I.ClockIcon} title="See what the resource looked like, and when it changed">
        <p>
          Config keeps configuration items for the resources it records. To read them for one resource, ask for its
          history. The default order is newest first, and <code>Forward</code> lists the oldest first.{" "}
          <Source href={HISTORY}>AWS docs</Source>
        </p>
        <Command
          text={`aws configservice get-resource-config-history \\
  --resource-type AWS::EC2::SecurityGroup --resource-id sg-0123456789abcdef0 \\
  --chronological-order Forward \\
  --query 'configurationItems[].[configurationItemCaptureTime,configurationItemStatus]'`}
        />
        <p>
          Drop the <code>--query</code> to read each item&apos;s <code>configuration</code>, a JSON string, and compare two neighbouring items to see which
          setting changed. This can only return what Config recorded. If there is nothing, check that a recorder is
          running. <Source href={RECORDER}>AWS docs</Source>
        </p>
        <Command text={`aws configservice describe-configuration-recorders`} />
      </FeatureSection>

      <FeatureSection Icon={I.UserKeyIcon} title="Find who made the change">
        <p>
          CloudTrail can look up management events in a Region for the last 90 days, filtered by resource name, user name
          or event name. <Source href={LOOKUP}>AWS docs</Source> Take the time of the changed item from the step above and
          look near it:
        </p>
        <Command
          text={`aws cloudtrail lookup-events --region REGION \\
  --lookup-attributes AttributeKey=ResourceName,AttributeValue=sg-0123456789abcdef0`}
        />
        <p>
          The lookup is rate limited to two requests a second per account and Region. <Source href={LOOKUP}>AWS docs</Source>{" "}
          For an older change you need a trail or an event data store that was already recording.{" "}
          <Source href={TRAIL}>AWS docs</Source>
        </p>
      </FeatureSection>

      <FeatureSection Icon={I.GridIcon} title="Find resources by their setting right now">
        <p>
          An advanced query runs a SQL-style SELECT over the current configuration items, so it answers &ldquo;what is
          set today&rdquo;, not &ldquo;what changed&rdquo;. <Source href={ADVANCED}>AWS docs</Source> Use it to find the
          other resources that share the setting a finding named. <Source href={SELECT}>AWS CLI reference</Source>
        </p>
        <Command
          text={`aws configservice select-resource-config \\
  --expression "SELECT resourceId WHERE resourceType = 'AWS::EC2::SecurityGroup'"`}
        />
      </FeatureSection>

      <FeatureSection Icon={I.ShieldIcon} title="What an OpsAgent finding shows, and what it does not">
        <p>
          Every OpsAgent finding names the resource, the check that raised it and the evidence it read, in plain words, so
          you can confirm it yourself. In the <Link href="/sample-report">sample report</Link>, a public bucket shows{" "}
          <code>block_public_access = false</code> and the policy status. A full scan runs every night, and a finding moves
          from open to resolved when a later scan reads the setting fixed. The{" "}
          <Link href="/features/checks">checks page</Link> lists what each check reads.
        </p>
        <p>
          OpsAgent does not read Config history, Security Hub findings or CloudTrail events. The{" "}
          <a href={TEMPLATE} rel="noopener noreferrer" target="_blank">public role template</a> grants none of those: for
          CloudTrail it allows only <code>DescribeTrails</code> and <code>GetTrailStatus</code>, which say whether logging
          is on. So a finding tells you what the setting is and which resource has it. For who changed it and when, use the
          Config history and CloudTrail steps above. The <Link href="/docs/read-only-aws-access">read-only access guide</Link>{" "}
          shows how to check the role before you create it.
        </p>
      </FeatureSection>

      <FeatureSection Icon={I.CheckIcon} title="A five-minute checklist">
        <ul className="bullets">
          <li>You have the resource ID or ARN, the Region, the account and the rule or control ID.</li>
          <li>You know which other resources fail the same rule.</li>
          <li>Config has a recorder running for that resource type, so its history exists.</li>
          <li>You have read two neighbouring configuration items and named the setting that changed.</li>
          <li>You searched CloudTrail within 90 days of that change for the user or role that made it.</li>
        </ul>
      </FeatureSection>
    </FeaturePage>
  );
}
