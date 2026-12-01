export type PortfolioReference = {
  author: string;
  date: string;
  title: string;
  website?: string;
  href: string;
  descriptor?: string;
  retrievalDate?: string;
};

export const portfolioReferences: PortfolioReference[] = [
  {
    author: "Amazon Web Services",
    date: "n.d.",
    title: "AWS Certified CloudOps Engineer - Associate",
    website: "AWS Training and Certification",
    href: "https://aws.amazon.com/certification/certified-cloudops-engineer-associate/",
  },
  {
    author: "Amazon Web Services",
    date: "n.d.",
    title: "AWS Certified DevOps Engineer - Professional",
    website: "AWS Training and Certification",
    href: "https://aws.amazon.com/certification/certified-devops-engineer-professional/",
  },
  {
    author: "Amazon Web Services",
    date: "n.d.",
    title: "AWS Certified Security - Specialty",
    website: "AWS Training and Certification",
    href: "https://aws.amazon.com/certification/certified-security-specialty/",
  },
  {
    author: "Amazon Web Services",
    date: "n.d.",
    title: "AWS Systems Manager Session Manager",
    website: "AWS Systems Manager User Guide",
    href: "https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html",
  },
  {
    author: "Amazon Web Services",
    date: "n.d.",
    title: "Control subnet traffic with network access control lists",
    website: "Amazon VPC User Guide",
    href: "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html",
  },
  {
    author: "Amazon Web Services",
    date: "n.d.",
    title: "Control traffic to your AWS resources using security groups",
    website: "Amazon VPC User Guide",
    href: "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html",
  },
  {
    author: "Amazon Web Services",
    date: "n.d.",
    title: "Infrastructure security in Amazon VPC",
    website: "Amazon VPC User Guide",
    href: "https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html",
  },
  {
    author: "Amazon Web Services",
    date: "n.d.",
    title: "Logging IP traffic using VPC Flow Logs",
    website: "Amazon VPC User Guide",
    href: "https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs.html",
  },
  {
    author: "Amazon Web Services",
    date: "n.d.",
    title: "Security",
    website: "AWS Well-Architected Framework",
    href: "https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html",
  },
  {
    author: "Amazon Web Services",
    date: "n.d.",
    title: "What is Amazon VPC?",
    website: "Amazon VPC User Guide",
    href: "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html",
  },
  {
    author: "Amazon Web Services",
    date: "n.d.",
    title: "What is IAM?",
    website: "AWS Identity and Access Management User Guide",
    href: "https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html",
  },
  {
    author: "Amazon Web Services",
    date: "n.d.",
    title: "What is the AWS assistant?",
    website: "AWS Assistant User Guide",
    href: "https://docs.aws.amazon.com/assistant/latest/userguide/what-is.html",
  },
  {
    author: "Chandramouli, R., Kautz, F., & Torres-Arias, S.",
    date: "2024",
    title:
      "Strategies for the integration of software supply chain security in DevSecOps CI/CD pipelines (NIST SP 800-204D)",
    website: "National Institute of Standards and Technology",
    href: "https://csrc.nist.gov/pubs/sp/800/204/d/final",
  },
  {
    author: "Cloud Native Computing Foundation",
    date: "n.d.",
    title: "CNCF platforms white paper",
    href: "https://tag-app-delivery.cncf.io/whitepapers/platforms/",
  },
  {
    author: "Cloud Native Computing Foundation",
    date: "2026, January 20",
    title: "The CNCF annual cloud native survey: The infrastructure of AI's future",
    href: "https://www.cncf.io/reports/the-cncf-annual-cloud-native-survey/",
  },
  {
    author: "Cloud Native Computing Foundation",
    date: "2026, November 10",
    title: "The CNCF technology radar Q3 2026",
    href: "https://www.cncf.io/reports/the-cncf-technology-radar-q3-2026/",
  },
  {
    author: "Cloud Native Computing Foundation & SlashData",
    date: "2026, November 10",
    title: "The state of cloud native development Q3 2026",
    href: "https://www.cncf.io/reports/the-state-of-cloud-native-development-q3-2026/",
  },
  {
    author: "Cybersecurity and Infrastructure Security Agency",
    date: "2023, April 11",
    title: "Zero Trust Maturity Model (Version 2.0)",
    href: "https://www.cisa.gov/resources-tools/resources/zero-trust-maturity-model",
  },
  {
    author: "DORA",
    date: "2025",
    title: "The state of AI-assisted software development 2025",
    href: "https://dora.dev/research/2025/dora-report/",
  },
  {
    author: "HashiCorp",
    date: "n.d.",
    title: "What is Terraform?",
    href: "https://developer.hashicorp.com/terraform/intro",
  },
  {
    author: "Kubernetes Authors",
    date: "n.d.",
    title: "Overview",
    website: "Kubernetes",
    href: "https://kubernetes.io/docs/concepts/overview/",
  },
  {
    author: "Microsoft",
    date: "n.d.",
    title: "Training for administrators",
    website: "Microsoft Learn",
    href: "https://learn.microsoft.com/en-us/training/career-paths/administrator",
  },
  {
    author: "Microsoft",
    date: "n.d.",
    title: "Training for DevOps engineers",
    website: "Microsoft Learn",
    href: "https://learn.microsoft.com/en-us/training/career-paths/devops-engineer",
  },
  {
    author: "Randstad",
    date: "n.d.",
    title: "Cloud Engineer (AWS) (Pasir Gudang, Johor or Penang)",
    descriptor: "Job advertisement",
    retrievalDate: "December 1, 2026",
    href: "https://www.randstad.com.my/jobs/cloud-engineer-aws-pasir-gudang-johor-or-penang_kuala-lumpur_47832080/",
  },
  {
    author: "Randstad",
    date: "2026, October 8",
    title: "Cloud Engineer",
    descriptor: "Job advertisement",
    href: "https://www.randstad.com.my/jobs/cloud-engineer_kuala-lumpur_47569883/",
  },
  {
    author: "Rose, S., Borchert, O., Mitchell, S., & Connelly, S.",
    date: "2020",
    title: "Zero trust architecture (NIST SP 800-207)",
    website: "National Institute of Standards and Technology",
    href: "https://doi.org/10.6028/NIST.SP.800-207",
  },
];
