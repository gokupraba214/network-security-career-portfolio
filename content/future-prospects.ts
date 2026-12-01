export type FutureProspectSource = {
  label: string;
  href: string;
};

export type FutureProspect = {
  icon: "layers" | "kubernetes" | "zero-trust";
  title: string;
  summary: string;
  impact: string;
  skills: string[];
  sources: FutureProspectSource[];
};

export const futureProspects: FutureProspect[] = [
  {
    icon: "layers",
    title: "Infrastructure as Code & Automation",
    summary:
      "Automates cloud infrastructure provisioning and configuration (HashiCorp, n.d.).",
    impact:
      "Cloud Engineers will increasingly use automation to manage infrastructure consistently.",
    skills: ["Terraform", "Infrastructure automation"],
    sources: [
      {
        label: "Terraform documentation",
        href: "https://developer.hashicorp.com/terraform/intro",
      },
    ],
  },
  {
    icon: "kubernetes",
    title: "Cloud-native Technologies",
    summary:
      "Containers and Kubernetes support the deployment and management of cloud applications (Kubernetes Authors, n.d.).",
    impact:
      "Cloud Engineers need to understand containerised workloads and their infrastructure.",
    skills: ["Docker", "Kubernetes"],
    sources: [
      {
        label: "Kubernetes: Overview",
        href: "https://kubernetes.io/docs/concepts/overview/",
      },
    ],
  },
  {
    icon: "zero-trust",
    title: "Zero Trust Security",
    summary:
      "Requires access to be verified rather than automatically trusted based on network location (Cybersecurity and Infrastructure Security Agency [CISA], 2023; Rose et al., 2020).",
    impact:
      "Cloud Engineers need to implement stronger identity and access controls.",
    skills: ["IAM", "Least privilege", "Network segmentation"],
    sources: [
      {
        label: "CISA: Zero Trust Maturity Model",
        href: "https://www.cisa.gov/resources-tools/resources/zero-trust-maturity-model",
      },
      {
        label: "NIST SP 800-207: Zero Trust Architecture",
        href: "https://doi.org/10.6028/NIST.SP.800-207",
      },
    ],
  },
];
