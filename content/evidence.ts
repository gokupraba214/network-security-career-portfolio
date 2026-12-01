export type ImageEvidence = {
  title: string;
  description: string;
  src: string;
  alt: string;
};

export type CourseEvidence = {
  title: string;
  fileName: string;
};

export const apiProjectEvidence: ImageEvidence[] = [
  {
    title: "Backend test run (local paths redacted)",
    description:
      "Terminal capture of the API platform's backend tests and passing summary, with local filesystem paths obscured.",
    src: "/evidence/projects/api-testing-platform/backend-tests-redacted.png",
    alt: "Redacted terminal capture showing the API platform backend test run and passing test summary.",
  },
  {
    title: "FastAPI interactive API documentation",
    description:
      "Swagger UI view of the API Testing & Regression Platform API.",
    src: "/evidence/projects/api-testing-platform/fastapi-swagger.png",
    alt: "FastAPI Swagger UI displaying the API Testing & Regression Platform and its health endpoint.",
  },
  {
    title: "Local Docker development environment (identifier redacted)",
    description:
      "Docker Desktop view of the local API platform environment and PostgreSQL container, with the container identifier obscured.",
    src: "/evidence/projects/api-testing-platform/docker-environment-redacted.png",
    alt: "Redacted Docker Desktop view showing the local API testing platform environment and PostgreSQL container.",
  },
];

export const googleCybersecurityCourses: CourseEvidence[] = [
  {
    title: "Foundations of Cybersecurity",
    fileName: "Foundations of Cybersecurity.pdf",
  },
  {
    title: "Play It Safe: Manage Security Risks",
    fileName: "Manage Security Risks.pdf",
  },
  {
    title: "Connect and Protect: Networks and Network Security",
    fileName: "Networks and Network.pdf",
  },
  {
    title: "Tools of the Trade: Linux and SQL",
    fileName: "Linux and SQL.pdf",
  },
  {
    title: "Assets, Threats, and Vulnerabilities",
    fileName: "Assets, Threats, and Vulnerabilities.pdf",
  },
  {
    title: "Sound the Alarm: Detection and Response",
    fileName: "Detection and Response.pdf",
  },
];

export const awsRestartEvidence = {
  title: "AWS re/Start training progress",
  description:
    "Ongoing training with reported practice in EC2, S3, VPC, Linux, SSH, databases, Python, security, networking, IAM and CloudWatch. Grade columns are obscured in this copy.",
  src: "/evidence/training/aws-restart-progress-redacted.png",
  alt: "Redacted AWS re/Start learning platform progress page showing course modules; grade information is hidden.",
};
