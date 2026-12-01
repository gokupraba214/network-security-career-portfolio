export type SkillExperienceType =
  | "workplace"
  | "internship"
  | "project"
  | "training";

export type SkillExperience = {
  type: SkillExperienceType;
  label: string;
};

export type SkillItem = {
  name: string;
  experience: SkillExperience[];
};

export type SkillGroup = {
  icon:
    | "cloud"
    | "network"
    | "systems"
    | "devops"
    | "programming"
    | "database"
    | "operations";
  title: string;
  skills: SkillItem[];
};

export type CompetencyGoal = {
  title: string;
  activity: string;
  evidence: string;
};

export const skillGroups: SkillGroup[] = [
  {
    icon: "cloud",
    title: "Cloud",
    skills: [
      {
        name: "AWS EC2, S3, VPC, IAM and CloudWatch",
        experience: [
          { type: "training", label: "AWS re/Start · current learning" },
        ],
      },
    ],
  },
  {
    icon: "network",
    title: "Networking",
    skills: [
      {
        name: "DNS, DHCP and IP configuration",
        experience: [{ type: "workplace", label: "Micron · workplace" }],
      },
      {
        name: "Networking fundamentals",
        experience: [
          { type: "workplace", label: "Micron · workplace" },
          { type: "training", label: "AWS re/Start · current learning" },
        ],
      },
    ],
  },
  {
    icon: "systems",
    title: "Systems",
    skills: [
      {
        name: "Linux basics and SSH",
        experience: [
          { type: "training", label: "AWS re/Start · current learning" },
        ],
      },
      {
        name: "Active Directory",
        experience: [{ type: "workplace", label: "Micron · workplace" }],
      },
    ],
  },
  {
    icon: "devops",
    title: "DevOps & containers",
    skills: [
      {
        name: "Docker, Docker Compose and Git",
        experience: [
          { type: "project", label: "API Testing Platform · ongoing project" },
        ],
      },
      {
        name: "GitHub Actions / CI workflow",
        experience: [
          { type: "project", label: "API Testing Platform · ongoing project" },
        ],
      },
    ],
  },
  {
    icon: "programming",
    title: "Programming & Backend",
    skills: [
      {
        name: "Python",
        experience: [
          { type: "training", label: "AWS re/Start · current learning" },
          { type: "project", label: "API Testing Platform · ongoing project" },
        ],
      },
      {
        name: "PHP and JavaScript",
        experience: [{ type: "internship", label: "Bluedale · internship" }],
      },
      {
        name: "HTML, CSS and Bootstrap",
        experience: [{ type: "internship", label: "Bluedale · internship" }],
      },
      {
        name: "TypeScript",
        experience: [
          { type: "project", label: "API Testing Platform · ongoing project" },
        ],
      },
      {
        name: "FastAPI",
        experience: [
          { type: "project", label: "API Testing Platform · ongoing project" },
        ],
      },
    ],
  },
  {
    icon: "database",
    title: "Databases",
    skills: [
      {
        name: "PostgreSQL",
        experience: [
          { type: "project", label: "API Testing Platform · ongoing project" },
        ],
      },
      {
        name: "MySQL",
        experience: [{ type: "internship", label: "Bluedale · internship" }],
      },
    ],
  },
  {
    icon: "operations",
    title: "IT Operations",
    skills: [
      {
        name: "Incident management, monitoring and troubleshooting",
        experience: [{ type: "workplace", label: "Micron · workplace" }],
      },
    ],
  },
];

export const transferableStrengths = [
  "Troubleshooting and log analysis",
  "Development environment setup",
  "Independent learning",
  "Teamwork and knowledge sharing",
];

export const competencyGoals: CompetencyGoal[] = [
  {
    title: "Advanced Linux Administration",
    activity:
      "Practise users, permissions, services, storage, networking and logs in a Linux lab.",
    evidence: "Redacted lab notes, commands and service checks.",
  },
  {
    title: "Cloud Infrastructure Architecture",
    activity:
      "Design a multi-tier AWS lab and document availability, backup and cost choices.",
    evidence: "Annotated architecture diagram and test record.",
  },
  {
    title: "Cloud Networking",
    activity:
      "Build a sandbox VPC with subnets, routes and scoped security controls.",
    evidence: "Redacted configuration, connectivity tests and flow-log review.",
  },
  {
    title: "Cloud Security",
    activity:
      "Apply least-privilege IAM, segmentation, encryption and logging in a lab.",
    evidence: "Control checklist and redacted validation results.",
  },
  {
    title: "CI/CD Implementation",
    activity:
      "Create a sample-app pipeline with automated tests and a security check.",
    evidence: "Pipeline configuration and successful run log.",
  },
  {
    title: "Terraform / Infrastructure as Code",
    activity:
      "Provision a small sandbox resource; review the plan, apply it and tear it down.",
    evidence: "Terraform files, reviewed plan and teardown record.",
  },
  {
    title: "Kubernetes",
    activity:
      "Deploy a sample containerized service to a local Kubernetes cluster.",
    evidence: "Manifests and verified workload and service status.",
  },
];
