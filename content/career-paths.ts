export type CareerSource = {
  label: string;
  href: string;
};

export type CareerPathway = {
  icon: "cloud" | "workflow" | "shield";
  title: string;
  direction: string;
  purpose: string;
  responsibilities: string[];
  technicalSkills: string[];
  professionalSkills: string[];
  qualifications: string[];
  industries: string[];
  progression: string;
  securityResponsibilities: string[];
  sources: CareerSource[];
};

export const careerPathways: CareerPathway[] = [
  {
    icon: "cloud",
    title: "Cloud Engineer",
    direction: "Initial career goal",
    purpose: "Builds and manages cloud infrastructure, networks, servers and services.",
    responsibilities: [
      "Provision, configure, monitor and troubleshoot cloud resources.",
      "Design VPCs, subnets, routes and service connectivity.",
      "Maintain reliability through patching, backups, capacity checks and runbooks.",
      "Document changes; coordinate with application, infrastructure and security teams.",
    ],
    technicalSkills: [
      "Cloud platforms, compute, storage and core services",
      "TCP/IP, DNS, routes, subnets and network troubleshooting",
      "Linux or Windows, scripting and infrastructure automation",
      "Monitoring, logs, backups and recovery",
    ],
    professionalSkills: [
      "Troubleshooting and prioritisation",
      "Documentation and handovers",
      "Cross-team communication",
      "Change management and service ownership",
    ],
    qualifications: [
      "Computing study or equivalent experience; employer requirements vary.",
      "AWS Certified CloudOps Engineer - Associate (optional example, not held): AWS targets candidates with about one year deploying, managing and operating AWS workloads.",
    ],
    industries: [
      "Technology and cloud providers",
      "Financial services and telecommunications",
      "Healthcare, retail and public sector",
    ],
    progression:
      "Cloud support or operations → Cloud Engineer → senior cloud, platform, reliability or architecture roles; titles vary by employer.",
    securityResponsibilities: [
      "Segment workloads and limit exposure with VPCs, routes and scoped security groups.",
      "Apply secure configuration, patching, encryption and logging; use IAM as a separate identity control.",
      "Retain operational and network telemetry for detection and incident response.",
    ],
    sources: [
      {
        label: "Microsoft Learn: Training for administrators (cross-cloud role reference)",
        href: "https://learn.microsoft.com/en-us/training/career-paths/administrator",
      },
      {
        label: "AWS Certified CloudOps Engineer - Associate",
        href: "https://aws.amazon.com/certification/certified-cloudops-engineer-associate/",
      },
      {
        label: "AWS Well-Architected Framework: Security",
        href: "https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html",
      },
    ],
  },
  {
    icon: "workflow",
    title: "DevOps Engineer",
    direction: "Long-term career goal",
    purpose: "Automates software development, testing and deployment.",
    responsibilities: [
      "Build CI/CD workflows for builds, tests, releases and deployments.",
      "Automate infrastructure and operations with code and version control.",
      "Improve release reliability with observability, staged releases and rollback.",
      "Coordinate across development, operations and security.",
    ],
    technicalSkills: [
      "Git, scripting and CI/CD workflows",
      "Cloud infrastructure, containers and Infrastructure as Code",
      "Automated testing, monitoring and deployment",
      "Pipeline security, dependency/image scanning and secret handling",
    ],
    professionalSkills: [
      "Cross-team collaboration",
      "Systems thinking across development and production",
      "Incident-led learning",
      "Balancing delivery, reliability and risk",
    ],
    qualifications: [
      "Software, infrastructure or operations experience; employer requirements vary.",
      "AWS Certified DevOps Engineer - Professional (later-stage example, not held): AWS recommends 2+ years operating AWS, plus software-development lifecycle and scripting experience.",
    ],
    industries: [
      "Software and technology companies",
      "Cloud services and consulting",
      "Financial services, telecoms, healthcare and other software-led organisations",
    ],
    progression:
      "Development, build/release, systems or cloud operations → DevOps/DevSecOps Engineer → senior platform, reliability or leadership roles; not guaranteed.",
    securityResponsibilities: [
      "Secure CI/CD identities, credentials, build agents, source code and artifacts.",
      "Integrate dependency, container and infrastructure checks into delivery.",
      "Use controlled approvals, auditable deployments, secure defaults and tested recovery.",
    ],
    sources: [
      {
        label: "Microsoft Learn: Training for DevOps engineers",
        href: "https://learn.microsoft.com/en-us/training/career-paths/devops-engineer",
      },
      {
        label: "AWS Certified DevOps Engineer - Professional",
        href: "https://aws.amazon.com/certification/certified-devops-engineer-professional/",
      },
      {
        label: "AWS Well-Architected Framework: Security",
        href: "https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html",
      },
    ],
  },
  {
    icon: "shield",
    title: "Cloud Security Engineer",
    direction: "Related alternative",
    purpose: "Protects cloud infrastructure, applications and data.",
    responsibilities: [
      "Review cloud architecture and configuration for risks and control gaps.",
      "Design guardrails for identity, network access, data and workloads.",
      "Improve security monitoring, vulnerability response and incident readiness.",
      "Partner with engineers on practical, testable and auditable controls.",
    ],
    technicalSkills: [
      "Cloud architecture, shared responsibility and security services",
      "Identity, network controls and encryption",
      "Security logs, alerting, vulnerability analysis and response",
      "Scripting and IaC for repeatable controls",
    ],
    professionalSkills: [
      "Risk analysis and clear communication",
      "Collaborative influence on secure design",
      "Investigation, evidence handling and documentation",
      "Incident coordination and remediation",
    ],
    qualifications: [
      "Computing/cybersecurity study and practical cloud-security experience may be expected; requirements vary.",
      "AWS Certified Security - Specialty (advanced example, not held): AWS describes experienced candidates with 5 years of IT security and 2+ years securing AWS workloads.",
    ],
    industries: [
      "Cloud and cybersecurity providers",
      "Financial services, healthcare and telecommunications",
      "Technology, retail and public-sector cloud operators",
    ],
    progression:
      "Security operations, infrastructure or cloud engineering → Cloud Security Engineer → senior cloud security, architecture or leadership roles; pathways vary.",
    securityResponsibilities: [
      "Apply layered identity, network, compute and data controls.",
      "Validate segmentation, exposure, encryption, configuration and monitoring.",
      "Support threat analysis, incident response, remediation and control improvement.",
    ],
    sources: [
      {
        label: "AWS Well-Architected Framework: Security",
        href: "https://docs.aws.amazon.com/wellarchitected/latest/framework/security.html",
      },
      {
        label: "AWS Certified Security - Specialty",
        href: "https://aws.amazon.com/certification/certified-security-specialty/",
      },
    ],
  },
];
