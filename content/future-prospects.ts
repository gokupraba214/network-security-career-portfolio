export type FutureProspectSource = {
  label: string;
  href: string;
};

export type FutureProspect = {
  icon: "layers" | "platform" | "kubernetes" | "ai" | "supply-chain" | "zero-trust";
  title: string;
  summary: string;
  impact: string;
  skills: string[];
  evidence?: string;
  sources: FutureProspectSource[];
};

export const futureProspects: FutureProspect[] = [
  {
    icon: "layers",
    title: "Infrastructure as Code & automation",
    summary:
      "Versioned, reusable configuration provisions cloud resources consistently.",
    impact:
      "Cloud Engineers can standardize networks, compute, IAM and monitoring while reviewing planned changes.",
    skills: ["Terraform", "Version control", "Plan review", "Automation"],
    sources: [
      {
        label: "Terraform: What is Terraform?",
        href: "https://developer.hashicorp.com/terraform/intro",
      },
      {
        label: "CNCF Technology Radar Q3 2026",
        href: "https://www.cncf.io/reports/the-cncf-technology-radar-q3-2026/",
      },
    ],
  },
  {
    icon: "platform",
    title: "Platform Engineering",
    summary:
      "Internal platforms offer shared infrastructure and developer workflows as reusable services.",
    impact:
      "Cloud Engineers may build self-service foundations, standard patterns and security guardrails.",
    skills: ["Automation", "Platform APIs", "Observability", "Developer experience"],
    evidence:
      "CNCF/SlashData Q3 2026: 93% of surveyed developers worked where DevOps standardization or internal platforms were used.",
    sources: [
      {
        label: "CNCF Platforms White Paper",
        href: "https://tag-app-delivery.cncf.io/whitepapers/platforms/",
      },
      {
        label: "State of Cloud Native Development Q3 2026",
        href: "https://www.cncf.io/reports/the-state-of-cloud-native-development-q3-2026/",
      },
    ],
  },
  {
    icon: "kubernetes",
    title: "Cloud-native & Kubernetes",
    summary:
      "Containers and Kubernetes support declarative deployment, scaling and recovery.",
    impact:
      "Cloud Engineers working with these workloads need container, cluster-networking, security and observability skills.",
    skills: ["Containers", "Kubernetes", "Cluster networking", "Workload security"],
    evidence:
      "CNCF's 2026 annual survey reports 82% of container users run Kubernetes in production.",
    sources: [
      {
        label: "CNCF Annual Cloud Native Survey",
        href: "https://www.cncf.io/reports/the-cncf-annual-cloud-native-survey/",
      },
      {
        label: "Kubernetes overview",
        href: "https://kubernetes.io/docs/concepts/overview/",
      },
    ],
  },
  {
    icon: "ai",
    title: "AI-assisted cloud operations",
    summary:
      "Cloud assistants can help answer resource questions and investigate supported operational issues.",
    impact:
      "Use AI to support investigation, then verify its recommendations; DORA describes AI as amplifying existing organizational strengths and weaknesses.",
    skills: ["Cloud fundamentals", "Observability", "Validation", "Operational judgement"],
    sources: [
      {
        label: "AWS assistant user guide",
        href: "https://docs.aws.amazon.com/assistant/latest/userguide/what-is.html",
      },
      {
        label: "DORA State of AI-assisted Software Development 2025",
        href: "https://dora.dev/research/2025/dora-report/",
      },
    ],
  },
  {
    icon: "supply-chain",
    title: "DevSecOps & software supply-chain security",
    summary:
      "NIST guidance covers integrating supply-chain security measures into CI/CD pipelines.",
    impact:
      "Cloud Engineers can help secure pipeline identities, dependencies, artifacts and deployment controls.",
    skills: ["CI/CD security", "Artifact provenance", "Dependency scanning", "Secrets and identity"],
    sources: [
      {
        label: "NIST SP 800-204D",
        href: "https://csrc.nist.gov/pubs/sp/800/204/d/final",
      },
    ],
  },
  {
    icon: "zero-trust",
    title: "Zero Trust Security",
    summary:
      "Zero Trust shifts access decisions away from network location and toward least-privilege, per-request checks.",
    impact:
      "Cloud Engineers combine identity-aware access with network controls for users, workloads and services.",
    skills: ["IAM", "Workload identities", "Segmentation", "Per-request policy"],
    sources: [
      {
        label: "CISA Zero Trust Maturity Model",
        href: "https://www.cisa.gov/resources-tools/resources/zero-trust-maturity-model",
      },
      {
        label: "NIST SP 800-207: Zero Trust Architecture",
        href: "https://doi.org/10.6028/NIST.SP.800-207",
      },
    ],
  },
];
