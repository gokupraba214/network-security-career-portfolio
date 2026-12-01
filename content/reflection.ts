export type ReflectionAnswer = {
  number: string;
  question: string;
  response: string;
};

export const reflectionAnswers: ReflectionAnswer[] = [
  {
    number: "01",
    question: "What did I learn about my selected career?",
    response:
      "I learned that Cloud Engineering is more than creating cloud resources. It involves connecting compute, storage, networks and access controls, then monitoring and troubleshooting those services. That makes it a practical next step from my enterprise IT support background. DevOps is a longer-term direction that builds on this foundation with more automation and software-delivery work.",
  },
  {
    number: "02",
    question: "How has my understanding of network security changed?",
    response:
      "My Micron experience gave me practical exposure to DNS, DHCP and IP configuration. I now connect those fundamentals to cloud controls: VPCs, subnets and routes shape traffic paths, while security groups and network ACLs filter traffic at different scopes. IAM decides who can take actions; it is not itself a network control. Encryption in transit, logging and incident response complete the operational picture.",
  },
  {
    number: "03",
    question: "Which existing skills could help me enter this career?",
    response:
      "My Micron experience in troubleshooting, incident management, monitoring, networking and Active Directory gives me a foundation for cloud operations. Bluedale and my local API Testing Platform add web-development and Docker workflow practice, while AWS re/Start and Google Cybersecurity provide current structured learning. These are transferable foundations, not cloud-engineering employment.",
  },
  {
    number: "04",
    question: "What is my most important competency gap?",
    response:
      "My most important competency gap is Cloud Infrastructure Architecture. I want to strengthen my ability to design cloud environments and explain how networking, security, availability, backup and cost decisions fit together.",
  },
  {
    number: "05",
    question: "What is the first action I personally commit to taking?",
    response:
      "My first committed action is: “Complete an AWS VPC networking and security lab after my major academic commitments, then document the architecture and configurations.”",
  },
];

export const reflectionHighlights = [
  { label: "Initial career goal", value: "Cloud Engineer" },
  { label: "Long-term direction", value: "DevOps Engineering" },
];
