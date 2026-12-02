export type SkillExperienceType =
  | "workplace"
  | "internship"
  | "project"
  | "training";

export type SkillExperience = {
  type: SkillExperienceType;
  label: string;
};

export type SkillProficiency = "Beginner" | "Intermediate" | "Professional";

export type SkillItem = {
  name: string;
  proficiency: SkillProficiency;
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
    icon: "operations",
    title: "IT Operations",
    skills: [
      {
        name: "IT Operations",
        proficiency: "Professional",
        experience: [{ type: "workplace", label: "Micron · Nov 2021–Sep 2024" }],
      },
      {
        name: "Splunk",
        proficiency: "Professional",
        experience: [{ type: "workplace", label: "Micron · workplace exposure" }],
      },
      {
        name: "MES",
        proficiency: "Professional",
        experience: [{ type: "workplace", label: "Micron · workplace exposure" }],
      },
      {
        name: "ServiceNow",
        proficiency: "Professional",
        experience: [{ type: "workplace", label: "Micron · workplace exposure" }],
      },
      {
        name: "Remedy",
        proficiency: "Professional",
        experience: [{ type: "workplace", label: "Micron · monitored incident queues" }],
      },
      {
        name: "Troubleshooting and Incident Management",
        proficiency: "Professional",
        experience: [{ type: "workplace", label: "Micron · incident investigation and service restoration" }],
      },
      {
        name: "Monitoring and Log Analysis",
        proficiency: "Professional",
        experience: [{ type: "workplace", label: "Micron · monitoring cases and alerts" }],
      },
      {
        name: "Service Management",
        proficiency: "Professional",
        experience: [{ type: "workplace", label: "Micron · enterprise IT operations" }],
      },
    ],
  },
  {
    icon: "network",
    title: "Networking",
    skills: [
      {
        name: "DNS",
        proficiency: "Intermediate",
        experience: [{ type: "workplace", label: "Micron · practical IT support" }, { type: "training", label: "AWS re/Start · current learning" }],
      },
      {
        name: "DHCP",
        proficiency: "Intermediate",
        experience: [{ type: "workplace", label: "Micron · practical IT support" }, { type: "training", label: "AWS re/Start · current learning" }],
      },
      {
        name: "IP Configuration",
        proficiency: "Intermediate",
        experience: [{ type: "workplace", label: "Micron · practical IT support" }, { type: "training", label: "AWS re/Start · current learning" }],
      },
      {
        name: "Networking Fundamentals",
        proficiency: "Beginner",
        experience: [{ type: "workplace", label: "Micron · practical IT support" }, { type: "training", label: "AWS re/Start · current learning" }],
      },
    ],
  },
  {
    icon: "cloud",
    title: "Systems & Cloud",
    skills: [
      {
        name: "AWS EC2",
        proficiency: "Beginner",
        experience: [{ type: "training", label: "AWS re/Start · ongoing" }],
      },
      {
        name: "AWS S3",
        proficiency: "Beginner",
        experience: [{ type: "training", label: "AWS re/Start · ongoing" }],
      },
      {
        name: "AWS VPC",
        proficiency: "Beginner",
        experience: [{ type: "training", label: "AWS re/Start · ongoing" }],
      },
      {
        name: "AWS IAM",
        proficiency: "Beginner",
        experience: [{ type: "training", label: "AWS re/Start · ongoing" }],
      },
      {
        name: "AWS CloudWatch",
        proficiency: "Beginner",
        experience: [{ type: "training", label: "AWS re/Start · ongoing" }],
      },
      {
        name: "Linux",
        proficiency: "Beginner",
        experience: [{ type: "training", label: "AWS re/Start · ongoing" }, { type: "training", label: "Google Cybersecurity · current learning" }],
      },
      {
        name: "SSH",
        proficiency: "Beginner",
        experience: [{ type: "training", label: "AWS re/Start · ongoing" }],
      },
      {
        name: "Active Directory",
        proficiency: "Intermediate",
        experience: [{ type: "workplace", label: "Micron · user-account support" }],
      },
    ],
  },
  {
    icon: "devops",
    title: "DevOps & containers",
    skills: [
      {
        name: "Git",
        proficiency: "Intermediate",
        experience: [{ type: "project", label: "API Testing Platform · ongoing" }],
      },
      {
        name: "GitHub",
        proficiency: "Intermediate",
        experience: [{ type: "project", label: "API Testing Platform · ongoing" }],
      },
      {
        name: "Docker",
        proficiency: "Intermediate",
        experience: [{ type: "project", label: "API Testing Platform · ongoing" }],
      },
      {
        name: "Docker Compose",
        proficiency: "Intermediate",
        experience: [{ type: "project", label: "API Testing Platform · ongoing" }],
      },
      {
        name: "GitHub Actions / CI workflow",
        proficiency: "Beginner",
        experience: [{ type: "project", label: "API Testing Platform · learning and planned CI" }],
      },
    ],
  },
  {
    icon: "programming",
    title: "Programming & Backend",
    skills: [
      {
        name: "Python",
        proficiency: "Beginner",
        experience: [{ type: "training", label: "AWS re/Start · current learning" }, { type: "project", label: "API Testing Platform · ongoing" }, { type: "training", label: "Google Cybersecurity · in progress" }],
      },
      {
        name: "HTML",
        proficiency: "Beginner",
        experience: [{ type: "internship", label: "Bluedale · internship exposure" }],
      },
      {
        name: "CSS",
        proficiency: "Beginner",
        experience: [{ type: "internship", label: "Bluedale · internship exposure" }],
      },
      {
        name: "JavaScript",
        proficiency: "Beginner",
        experience: [{ type: "internship", label: "Bluedale · internship exposure" }],
      },
      {
        name: "PHP",
        proficiency: "Beginner",
        experience: [{ type: "internship", label: "Bluedale · internship exposure" }],
      },
      {
        name: "jQuery",
        proficiency: "Beginner",
        experience: [{ type: "internship", label: "Bluedale · internship exposure" }],
      },
      {
        name: "Bootstrap",
        proficiency: "Beginner",
        experience: [{ type: "internship", label: "Bluedale · internship exposure" }],
      },
      {
        name: "cPanel",
        proficiency: "Beginner",
        experience: [{ type: "internship", label: "Bluedale · internship exposure" }],
      },
      {
        name: "TypeScript",
        proficiency: "Beginner",
        experience: [{ type: "project", label: "API Testing Platform · ongoing" }],
      },
      {
        name: "FastAPI",
        proficiency: "Beginner",
        experience: [{ type: "project", label: "API Testing Platform · ongoing" }],
      },
    ],
  },
  {
    icon: "database",
    title: "Databases",
    skills: [
      {
        name: "PostgreSQL",
        proficiency: "Beginner",
        experience: [{ type: "project", label: "API Testing Platform · ongoing" }],
      },
      {
        name: "MySQL",
        proficiency: "Beginner",
        experience: [{ type: "internship", label: "Bluedale · internship exposure" }],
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
