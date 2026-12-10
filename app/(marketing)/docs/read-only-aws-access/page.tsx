import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { FeaturePage, FeatureSection } from "@/components/marketing/FeaturePage";
import { longDate } from "@/components/marketing/CompareView";
import * as I from "@/components/marketing/landing-icons";
import "../../landing.css";

const AS_OF = "2026-12-03";
// The managed-policy and boundary sections were read from the AWS docs on this later date.
const POLICIES_AS_OF = "2026-12-10";

const EXT_ID = "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-user_externalid.html";
const PASSROLE = "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_passrole.html";
const LAST_ACCESSED = "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_last-accessed.html";
const TRAIL = "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html";
const ANALYZER = "https://docs.aws.amazon.com/IAM/latest/UserGuide/what-is-access-analyzer.html";
const SIMULATE = "https://docs.aws.amazon.com/IAM/latest/APIReference/API_SimulatePrincipalPolicy.html";
const READ_ONLY_POLICY = "https://docs.aws.amazon.com/aws-managed-policy/latest/reference/ReadOnlyAccess.html";
const VIEW_ONLY_POLICY = "https://docs.aws.amazon.com/aws-managed-policy/latest/reference/ViewOnlyAccess.html";
const SECURITY_AUDIT_POLICY = "https://docs.aws.amazon.com/aws-managed-policy/latest/reference/SecurityAudit.html";
const BOUNDARIES = "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html";
const PUT_BOUNDARY = "https://docs.aws.amazon.com/cli/latest/reference/iam/put-role-permissions-boundary.html";
const SCPS = "https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html";
const DESCRIBE_ORG = "https://docs.aws.amazon.com/cli/latest/reference/organizations/describe-organization.html";
const DATADOG = "https://docs.datadoghq.com/integrations/amazon_web_services/";
const TEMPLATE = "https://github.com/OpsAgentDev/aws-read-only-checks/blob/main/policy/opsagent-read-role-v4.yaml";

export const metadata: Metadata = {
  title: "Read-only AWS access: verify a vendor's IAM role · OpsAgent",
  description:
    "How to check a monitoring vendor's cross-account role is really read-only: read its trust and permission policies, test them, and see what it did.",
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      headline: "How to verify a monitoring vendor's AWS access is really read-only",
      description: "Read the trust and permission policies of a cross-account role, test it, and see what the role actually did.",
      datePublished: AS_OF,
      dateModified: POLICIES_AS_OF,
      author: { "@type": "Organization", name: "OpsAgent", url: "https://opsagent.dev" },
      publisher: { "@type": "Organization", name: "OpsAgent", url: "https://opsagent.dev" },
      mainEntityOfPage: "https://opsagent.dev/docs/read-only-aws-access",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Docs", item: "https://opsagent.dev/docs/read-only-aws-access" },
        { "@type": "ListItem", position: 2, name: "Read-only AWS access" },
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

export default function ReadOnlyAwsAccess() {
  return (
    <FeaturePage
      slug="read-only-aws-access"
      kicker="Guide"
      title="How to verify a monitoring vendor's AWS access is really read-only"
      lead="A cross-account role is only as read-only as the policy attached to it. Here is where to look, what to run, and what a write permission looks like before you trust the label."
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <p className="compare-asof">AWS details read from the AWS docs on {longDate(AS_OF)}. Each one links to its page.</p>

      <FeatureSection Icon={I.KeyIcon} title="What read-only means in a cross-account role">
        <p>
          A third-party tool does not get your password. It assumes a role you create, and the role has two policies: a
          trust policy that says who may assume it, and a permission policy that says what it may do once it has.{" "}
          <Source href={EXT_ID}>AWS docs</Source>
        </p>
        <p>
          The trust policy should name the vendor&apos;s AWS account and require an ExternalId that is unique to your
          connection. The external ID is not a secret: anyone who can view the role can see it, and its job is to stop the
          confused-deputy problem, not to authenticate you. <Source href={EXT_ID}>AWS docs</Source>
        </p>
        <p>
          That is why &ldquo;we only ask for read-only access&rdquo; is a statement about the permission policy, not about
          the product&apos;s intentions. The policy is the thing you can read, diff and narrow.
        </p>
      </FeatureSection>

      <FeatureSection Icon={I.NoWriteIcon} title="Three places write access hides">
        <ol>
          <li>
            <strong>A wildcard, or a write verb.</strong> Look for <code>&quot;Action&quot;: &quot;*&quot;</code>, and for
            actions beginning with <code>Create</code>, <code>Put</code>, <code>Delete</code>, <code>Update</code>,{" "}
            <code>Modify</code>, <code>Terminate</code>, <code>Attach</code> or <code>Detach</code>. A policy can be
            mostly read-only and still let the tool change one thing.
          </li>
          <li>
            <strong>Setup features that need a write.</strong> Datadog&apos;s published AWS integration policy is a good
            example of the distinction: its resource collection makes read-only API calls, while the same policy includes{" "}
            <code>logs:PutSubscriptionFilter</code>, <code>s3:PutBucketNotification</code>, <code>sns:Publish</code> and{" "}
            <code>events:CreateEventBus</code> so it can wire up log and metric delivery.{" "}
            <Source href={DATADOG}>Datadog docs</Source> The writes configure collection inside your account; they are
            still writes, and you should know they are there.
          </li>
          <li>
            <strong>Role chaining with <code>iam:PassRole</code>.</strong> A role that may pass another role can hand that
            role&apos;s permissions to a service. AWS warns to grant it only for approved roles, scoped in{" "}
            <code>Resource</code>. <Source href={PASSROLE}>AWS docs</Source>
          </li>
        </ol>
      </FeatureSection>

      <FeatureSection Icon={I.ShieldIcon} title="Which AWS managed policy to start from">
        <p>
          Vendor guides, and the assistants that summarise them, usually say to start from an AWS managed policy. The three
          common ones differ in what the role can read. This section was read from the AWS managed-policy reference on{" "}
          {longDate(POLICIES_AS_OF)}. AWS edits these policies, so open the live version before you rely on it.
        </p>
        <ul className="bullets">
          <li>
            <strong>ReadOnlyAccess</strong> reads data as well as metadata. It includes <code>s3:Get*</code>,{" "}
            <code>dynamodb:Query</code> and <code>dynamodb:Scan</code>, <code>logs:Get*</code> and{" "}
            <code>logs:FilterLogEvents</code>, <code>lambda:Get*</code> and <code>ssm:Get*</code>, so a role with it can
            read object contents, table rows and log events. <Source href={READ_ONLY_POLICY}>AWS docs</Source>
          </li>
          <li>
            <strong>ViewOnlyAccess</strong> is described as view access to resources and basic metadata. The version read
            lists and describes resources, and has none of the data reads above.{" "}
            <Source href={VIEW_ONLY_POLICY}>AWS docs</Source>
          </li>
          <li>
            <strong>SecurityAudit</strong> is described as read access to security configuration metadata, for software that
            audits an account. It includes <code>s3:GetBucket*</code>, <code>s3:GetObjectAcl</code> and{" "}
            <code>s3:GetObjectTagging</code>, but not <code>s3:GetObject</code>.{" "}
            <Source href={SECURITY_AUDIT_POLICY}>AWS docs</Source>
          </li>
        </ul>
        <p>
          A verb scan is only a first pass. ReadOnlyAccess itself contains action names that start with a write-sounding
          verb, such as <code>logs:StartQuery</code>, <code>logs:StartLiveTail</code> and <code>s3express:CreateSession</code>.
          Look each one up in the service&apos;s documentation before you decide.{" "}
          <Source href={READ_ONLY_POLICY}>AWS docs</Source>
        </p>
        <p>To see what a role can read in your account, simulate the data reads. A role built on ViewOnlyAccess or SecurityAudit should come back denied.</p>
        <Command
          text={`aws iam simulate-principal-policy \\
  --policy-source-arn arn:aws:iam::<account-id>:role/<role> \\
  --action-names s3:GetObject dynamodb:Scan logs:GetLogEvents`}
        />
      </FeatureSection>

      <FeatureSection Icon={I.UserKeyIcon} title="Read the trust policy and the permission policy">
        <p>Start with the trust policy, then list both kinds of permission policy. Inline policies and attached managed policies are separate reads.</p>
        <Command
          text={`# Trust policy (the CLI returns it URL-encoded, this prints it decoded)
aws iam get-role --role-name <role> --query Role.AssumeRolePolicyDocument --output text \\
  | python3 -c 'import sys,urllib.parse; print(urllib.parse.unquote(sys.stdin.read()))'

# Attached managed policies, then the document behind each one
aws iam list-attached-role-policies --role-name <role>
aws iam get-policy-version --policy-arn <policy-arn> --version-id <version> --query PolicyVersion.Document

# Inline policies
aws iam list-role-policies --role-name <role>
aws iam get-role-policy --role-name <role> --policy-name <name> --query PolicyDocument`}
        />
        <p>
          To test a specific action instead of reading for it, simulate the role. The simulation checks authorisation and
          performs nothing. <Source href={SIMULATE}>AWS docs</Source>
        </p>
        <Command
          text={`aws iam simulate-principal-policy \\
  --policy-source-arn arn:aws:iam::<account-id>:role/<role> \\
  --action-names s3:PutObject ec2:TerminateInstances iam:PassRole`}
        />
      </FeatureSection>

      <FeatureSection Icon={I.LogIcon} title="Check what the role actually did">
        <p>
          CloudTrail event history is on by default, free, and keeps 90 days of management events per Region. Read and
          delete actions such as <code>CreateFunction</code> or <code>DeleteBucket</code> are management events, so a
          write from the vendor&apos;s session should appear there. <Source href={TRAIL}>AWS docs</Source>
        </p>
        <p>
          IAM last-accessed information shows which actions the role attempted, including denied attempts, but only
          management actions: it does not cover data-plane reads such as <code>GetObject</code>, and it does not track{" "}
          <code>iam:PassRole</code> at all. <Source href={LAST_ACCESSED}>AWS docs</Source> For PassRole, CloudTrail will
          not show the permission being used either; look at the event that created or changed the resource that received
          the role. <Source href={PASSROLE}>AWS docs</Source>
        </p>
        <p>
          For a second opinion on who is shared into your account, an IAM Access Analyzer external access analyzer reports
          resources shared with an entity outside your zone of trust, including IAM roles.{" "}
          <Source href={ANALYZER}>AWS docs</Source>
        </p>
      </FeatureSection>

      <FeatureSection Icon={I.NoWriteIcon} title="Cap the role so it stays read-only">
        <p>
          A permissions boundary is a managed policy you set as the maximum permissions for a role. The role can do only
          what both its own policies and the boundary allow. If the boundary lists only reads, a write policy added to the
          role later is still blocked.{" "}
          <Source href={BOUNDARIES}>AWS docs</Source>
        </p>
        <Command
          text={`aws iam put-role-permissions-boundary --role-name <role> --permissions-boundary <policy-arn>`}
        />
        <p>
          <Source href={PUT_BOUNDARY}>AWS CLI reference</Source> An AWS Organizations service control policy sets limits for
          every role in an account, and grants nothing. It affects only member accounts, not the management account, and it
          is not available when the organization has only consolidated billing. <Source href={SCPS}>AWS docs</Source> To
          see which case you are in, run the command below from the account. If the account is not in an organization, there
          is no service control policy to use and the boundary is your lever.
        </p>
        <Command text={`aws organizations describe-organization --query 'Organization.[FeatureSet,MasterAccountId]'`} />
        <p>
          <Source href={DESCRIBE_ORG}>AWS CLI reference</Source> The output shows the feature set (<code>ALL</code> means
          service control policies can be used) and the management account&apos;s ID.
        </p>
      </FeatureSection>

      <FeatureSection Icon={I.CheckIcon} title="A five-minute checklist">
        <ul className="bullets">
          <li>The trust policy names the vendor&apos;s account and requires an <code>sts:ExternalId</code> condition.</li>
          <li>No <code>&quot;Action&quot;: &quot;*&quot;</code>, and no write verbs the tool does not need.</li>
          <li>Simulating <code>s3:GetObject</code>, <code>dynamodb:Scan</code> and <code>logs:GetLogEvents</code> is denied, unless the tool really reads that data.</li>
          <li>A permissions boundary caps the role at the reads you accepted.</li>
          <li><code>iam:PassRole</code> is absent, or scoped to one named role.</li>
          <li>CloudTrail shows no write events from the role&apos;s sessions in the last 90 days.</li>
          <li>Last-accessed lists the reads the product needs, and nothing surprising.</li>
          <li>Any write that setup requires is documented, and you know what it changes.</li>
        </ul>
        <p>
          Absence of evidence is not proof: 90 days is a short window, and data-plane reads never appear in event history.
          The permission policy is still the authoritative answer.
        </p>
      </FeatureSection>

      <FeatureSection Icon={I.ShieldIcon} title="What OpsAgent asks for">
        <p>
          The role is created from a template you can read before you create it, in the public{" "}
          <a href={TEMPLATE} rel="noopener noreferrer" target="_blank">aws-read-only-checks</a> repository. It requires an
          ExternalId per connection and allows only describe, list, get and simulate actions; there are no write
          permissions at all. It explicitly denies reading object contents, database rows, secret or parameter values, log
          events and function code.
        </p>
        <p>
          Two reads are worth naming because they look alarming in a policy: <code>iam:ListRoles</code> reads trust
          policies so OpsAgent can flag roles anyone can assume, with external IDs redacted before storage, and{" "}
          <code>cloudwatch:GetMetricData</code> returns metric numbers, not logs. The full list, and what each read is
          for, is on the <Link href="/security">Security page</Link>.
        </p>
        <p>
          If you are checking a role right now, the free{" "}
          <Link href="/tools/iam-trust-policy-check">IAM trust policy checker</Link> reads{" "}
          <code>aws iam list-roles</code> output in your browser and flags roles anyone can assume, or roles that trust
          another account without an ExternalId. Nothing is uploaded.
        </p>
      </FeatureSection>
    </FeaturePage>
  );
}
