// Anonymised from a real scan of our own AWS account. Identifiers are changed: the account is the AWS
// documentation placeholder and every resource is called example-*. Keep real values out of this file.

export type SampleFinding = {
  id: string;
  checkId: string;
  severity: "high" | "medium";
  status: "open" | "resolved";
  title: string;
  resource: string;
  explanation: string;
  /** What OpsAgent read to reach the finding: a plain-words account of the evidence. */
  evidence: string;
  fix: string;
  /** The console path, as the product's own next-step text gives it. */
  consolePath: string;
  /** The equivalent CLI command, when there is one. Placeholders are in angle brackets. */
  command?: string;
};

export const SAMPLE_FINDINGS: SampleFinding[] = [
  {
    id: "sample-1",
    checkId: "iam-hygiene",
    severity: "high",
    status: "open",
    title: "An IAM user has administrator access",
    resource: "arn:aws:iam::123456789012:user/example-admin",
    explanation:
      "This user has the AdministratorAccess policy attached directly, so anyone holding its keys or password can do anything in the account. Found by reading the user's attached policies.",
    fix: "Move the permissions to a role that people assume with MFA, scoped to what they need, then detach the policy from the user.",
    evidence:
      "The user's attached policies include AdministratorAccess (admin = true). Only policies attached directly to the user are read; group and inline policies are not.",
    consolePath:
      "IAM console > Users > the user > Permissions > remove AdministratorAccess.",
    command:
      "aws iam detach-user-policy --user-name example-admin --policy-arn arn:aws:iam::aws:policy/AdministratorAccess",
  },
  {
    id: "sample-2",
    checkId: "iam-hygiene",
    severity: "high",
    status: "resolved",
    title: "The root account has no MFA",
    resource: "arn:aws:iam::123456789012:root",
    explanation:
      "The root user can close the account and cannot be restricted by policy. Without MFA, a leaked password is enough. Found in the account's credential report. It was fixed the day after the first scan.",
    fix: "Turn on MFA for the root user, preferably with a hardware key, and keep the key somewhere safe.",
    evidence:
      "The account's credential report showed the root user with MFA off (root = true, mfa = false) on the first scan. The next scan found it on.",
    consolePath:
      "Sign in as root > account menu > Security credentials > Assign MFA device. Or remove root credentials centrally: IAM > Root access management, in the management account.",
  },
  {
    id: "sample-3",
    checkId: "public-exposure",
    severity: "high",
    status: "open",
    title: "A storage bucket is public",
    resource: "example-templates-bucket",
    explanation:
      "Anyone on the internet can read this bucket. That is sometimes on purpose, such as files you publish for download. Found by reading the bucket's public-access settings and policy.",
    fix: "Confirm it holds nothing private. If it is meant to be public, say so by accepting the finding; if not, turn on public-access blocking.",
    evidence:
      "The bucket's block-public-access setting is off and its policy allows public reads (block_public_access = false, policy status = public).",
    consolePath:
      "S3 console > the bucket > Permissions > Block public access > Edit > turn all on.",
    command:
      "aws s3api put-public-access-block --bucket example-templates-bucket --public-access-block-configuration BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true",
  },
  {
    id: "sample-4",
    checkId: "logging-and-detection",
    severity: "high",
    status: "open",
    title: "Threat detection is off in 16 regions",
    resource: "Threat detection, account 123456789012",
    explanation:
      "AWS's threat detection service is not switched on in 16 regions, so unusual activity there, such as a stolen key used abroad, would go unnoticed. Found by checking the service's status region by region.",
    fix: "Turn threat detection on in every region you could be attacked in, or block the regions you never use.",
    evidence:
      "The status of GuardDuty in each region of the account; 16 of them had no active detector.",
    consolePath:
      "GuardDuty console > Get started > Enable GuardDuty, in each listed region. An organisation can enable it for every account and region from its delegated administrator.",
    command:
      "aws guardduty create-detector --enable --region <region>",
  },
  {
    id: "sample-5",
    checkId: "backup-coverage",
    severity: "medium",
    status: "open",
    title: "A server is not in any backup plan",
    resource: "example-nat-instance",
    explanation:
      "No backup plan covers this server, so if it is lost nothing can bring it back. Found by comparing the account's backup plans with its running servers.",
    fix: "Add the server to a backup plan, or note why it can be rebuilt from code and accept the finding.",
    evidence:
      "The server is running, and no backup plan in the account selects it (in backup plan = false).",
    consolePath:
      "AWS Backup console > Backup plans > the plan > Assign resources, and add the server.",
  },
  {
    id: "sample-6",
    checkId: "backup-coverage",
    severity: "medium",
    status: "open",
    title: "A disk volume is not in any backup plan",
    resource: "example-data-volume",
    explanation:
      "No backup plan covers this disk. Found by comparing the account's backup plans with its attached disks.",
    fix: "Add the volume to a backup plan with a retention you can live with.",
    evidence:
      "The volume is attached to a server, and no backup plan in the account selects it (in backup plan = false).",
    consolePath:
      "AWS Backup console > Backup plans > the plan > Assign resources, and add the volume.",
  },
  {
    id: "sample-7",
    checkId: "backup-coverage",
    severity: "medium",
    status: "resolved",
    title: "A database is not in any backup plan",
    resource: "example-db",
    explanation:
      "No backup plan covered this database. Found by comparing the account's backup plans with its databases. It was added to a plan the same day.",
    fix: "Add the database to a backup plan.",
    evidence:
      "No backup plan selected the database and it had no automated backups (in backup plan = false). The next scan found it in a plan.",
    consolePath:
      "AWS Backup console > Backup plans > the plan > Assign resources, and add the database.",
  },
];

export const SAMPLE_BRIEFING: { date: string; summary: string; lines: string[] } = {
  date: "20 November 2026",
  summary: "5 findings are open: 3 high and 2 medium. 2 were resolved since the first scan.",
  lines: [
    "High: an IAM user has administrator access.",
    "High: a storage bucket is public.",
    "High: threat detection is off in 16 regions.",
    "Resolved: the root account now has MFA.",
    "The connection is healthy and the last full scan finished overnight.",
  ],
};

export const SAMPLE_META = {
  generatedAt: "November 2026",
  note: "Anonymised from a real scan of our own AWS account. Identifiers changed.",
} as const;
