export type JobMarketEvidence = {
  employer: string;
  title: string;
  location: string;
  checked: string;
  closing: string;
  requirements: string[];
  href: string;
};

export const malaysiaJobEvidence: JobMarketEvidence[] = [
  {
    employer:
      "End employer not named; the listing reports the industry as a system integrator (SI).",
    title: "Cloud Engineer",
    location: "Kuala Lumpur, Wilayah Persekutuan",
    checked: "December 2, 2026",
    closing: "December 6, 2026",
    requirements: [
      "Three to six years in cloud operations or infrastructure roles.",
      "Production experience with AWS, Azure or GCP.",
      "Cloud networking, security and IAM knowledge; strong communication.",
      "Bachelor's degree listed; no additional qualification specified.",
    ],
    href: "https://www.randstad.com.my/jobs/cloud-engineer_kuala-lumpur_47569883/",
  },
  {
    employer: "End employer not named; advertisement hosted by Randstad Malaysia.",
    title: "Cloud Engineer (AWS) (Pasir Gudang, Johor or Penang)",
    location: "Johor or Penang, Malaysia",
    checked: "December 2, 2026",
    closing: "January 27, 2027",
    requirements: [
      "AWS is the primary cloud, with Azure and OCI also named.",
      "Cloud architecture, deployment, operations, migrations and automation.",
      "Incident resolution, security hardening and performance tuning.",
      "Requires 4+ years of hands-on experience designing, administering and troubleshooting production cloud environments, with strong AWS proficiency and Azure or OCI exposure.",
      "VMware, Linux/Windows administration, Terraform or Ansible, scripting, cloud networking and enterprise security/compliance are also listed.",
    ],
    href: "https://www.randstad.com.my/jobs/cloud-engineer-aws-pasir-gudang-johor-or-penang_kuala-lumpur_47832080/",
  },
];
