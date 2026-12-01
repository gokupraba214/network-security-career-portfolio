export type DevelopmentGoal = {
  skill: string;
  activity: string;
  evidence: string;
  timeline: string;
  priority?: boolean;
};

export type DevelopmentStage = {
  number: string;
  title: string;
  timeframe: string;
  focus: string;
  goals: DevelopmentGoal[];
};

export const developmentStages: DevelopmentStage[] = [
  {
    number: "01",
    title: "Current academic period",
    timeframe: "Now · coursework permitting",
    focus:
      "Keep current learning moving without adding deadlines that compete with FYP and coursework.",
    goals: [
      {
        skill: "Linux, Cloud Networking and Cloud Security foundations",
        activity:
          "Continue AWS re/Start and the Google Cybersecurity Professional Certificate at a sustainable pace. After each relevant AWS re/Start session, record three points: the concept, a command or control, and how it can be checked.",
        evidence:
          "A short learning-log entry for each relevant completed session. Keep the API Testing Platform local and in development; cloud deployment is not required.",
        timeline:
          "Throughout the current academic period; no catch-up deadline.",
      },
    ],
  },
  {
    number: "02",
    title: "After major academic deadlines",
    timeframe: "A proposed 8–12 week learning block",
    focus:
      "Start with Cloud Infrastructure Architecture through the committed VPC lab, then build supporting systems and security skills. Extend the window if academic work requires it.",
    goals: [
      {
        skill: "Cloud Infrastructure Architecture",
        priority: true,
        activity:
          "Complete an AWS VPC networking and security lab after major academic commitments, then document the architecture and configurations.",
        evidence:
          "A documented VPC architecture, configuration notes and lab verification results.",
        timeline: "First action after major academic commitments; allow 2–3 weeks.",
      },
      {
        skill: "Advanced Linux Administration",
        activity:
          "Complete three focused lab tasks: users and permissions, service management, and storage or log investigation. Record the command and a verification step for each.",
        evidence:
          "Three sets of redacted lab notes with command output and verification results.",
        timeline: "Next 2–3 weeks of the learning block.",
      },
      {
        skill: "Cloud Networking",
        activity:
          "Use an AWS re/Start exercise or approved training sandbox to work through one VPC with two subnet tiers, route tables, and scoped security-group and network-ACL rules. Check three traffic cases: allowed application traffic, blocked direct access and the intended admin path.",
        evidence:
          "A redacted VPC diagram or configuration, plus a three-case connectivity test record.",
        timeline:
          "Following 2–3 weeks; use training resources, not a public application deployment.",
      },
      {
        skill: "Cloud Security",
        activity:
          "In a course or approved sandbox, apply a least-privilege IAM policy, a scoped network rule, encryption and a logging control to a test resource. Verify one intended action, one denied action and the resulting log event.",
        evidence:
          "A redacted policy/control checklist, the two access-test results and a log record.",
        timeline: "Final 2 weeks of this learning block.",
      },
    ],
  },
  {
    number: "03",
    title: "Building DevOps capabilities",
    timeframe: "After the infrastructure foundations",
    focus:
      "Add automation in small increments, using local or approved test environments rather than requiring cloud deployment.",
    goals: [
      {
        skill: "Terraform / Infrastructure as Code",
        activity:
          "Write a version-controlled Terraform configuration for one small non-production resource. Run formatting, validation and a plan; apply only in an approved sandbox, then destroy any created resources.",
        evidence:
          "Configuration files, validation output, a reviewed plan and teardown record. Never include credentials.",
        timeline:
          "One 2–4 week block after the Stage 2 foundations; pause or extend as needed.",
      },
      {
        skill: "CI/CD Implementation",
        activity:
          "Add one GitHub Actions workflow to the API Testing Platform that runs an available automated check on a push or pull request. If no suitable check exists yet, add one focused check first. Keep the workflow CI-only; it does not deploy the app.",
        evidence:
          "The workflow file and one successful run log.",
        timeline:
          "A separate 2–4 week block after or alongside the IaC work.",
      },
      {
        skill: "Kubernetes",
        activity:
          "Run a sample containerized service in a local Kubernetes cluster. Check that one workload becomes ready, a service is reachable locally, and application logs can be inspected.",
        evidence:
          "Manifests and redacted command output showing workload status, service access and logs.",
        timeline:
          "A 2–4 week local-lab block after container and deployment basics.",
      },
    ],
  },
  {
    number: "04",
    title: "Career preparation",
    timeframe: "Before beginning applications",
    focus:
      "Turn genuine work, learning and project evidence into clear application materials without overstating experience.",
    goals: [
      {
        skill: "Evidence-based job and interview preparation",
        activity:
          "Review five entry-level Cloud Engineer job advertisements. Map repeated requirements to evidence already available, then prepare three concise interview examples from Micron, Bluedale and the ongoing API project.",
        evidence:
          "A five-advertisement skills comparison, updated CV/LinkedIn descriptions and three factual interview examples.",
        timeline:
          "A 2–4 week preparation window before applications; set the calendar dates when the academic schedule is clearer.",
      },
    ],
  },
];
