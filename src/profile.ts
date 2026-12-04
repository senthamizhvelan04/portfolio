export const resumeUrl = `${import.meta.env.BASE_URL}assets/Senthamizhvelan_M_Resume.pdf`;

export const projects = [
  {
    title: "TaskFlow",
    label: "Cloud & DevOps automation on AWS",
    summary: "I built the AWS environment and delivery pipeline for a task manager with a FastAPI backend and a PostgreSQL database.",
    image: "taskflow-app.png",
    alt: "TaskFlow showing task counts, a task creation form and the task list",
    tech: ["AWS", "Terraform", "Jenkins", "Docker Compose", "FastAPI", "PostgreSQL", "Prometheus", "Grafana"],
    github: "https://github.com/senthamizhvelan04/taskflow-devops",
    highlights: [
      "Provisioned a VPC, public subnet, security groups and an EC2 instance with encrypted EBS storage using Terraform.",
      "Built a five-stage Jenkins pipeline for checkout, automated tests, image build, container smoke testing and deployment.",
      "Ran the API and database with Docker Compose. Prometheus collected application metrics for Grafana dashboards.",
    ],
  },
  {
    title: "ExamPrep",
    label: "AI-powered question paper generator",
    summary: "I built a tool that turns a syllabus PDF into a question paper. Educators can choose question types and difficulty, then export to PDF or Word, or print.",
    image: "examprep-app.png",
    alt: "ExamPrep question paper generator interface",
    tech: ["AWS EC2", "Docker", "GitHub Actions", "GHCR", "Nginx", "React", "Gemini API", "Groq"],
    github: "https://github.com/senthamizhvelan04/Question-paper-generator",
    highlights: [
      "Built a multi-stage Docker image in GitHub Actions, pushed it to GHCR and deployed to EC2 in under 60 seconds.",
      "Used Gemini and Llama with automatic failover on rate-limit errors and prompts tailored to each question type.",
      "Injected deployment credentials through GitHub Secrets and configured the container to restart after server reboots.",
    ],
  },
];

export const technologies = [
  {
    group: "AWS cloud", signal: "Infrastructure",
    summary: "Compute, storage, networking and access control on AWS.",
    items: ["EC2", "VPC", "IAM", "S3", "ECR", "EBS", "RDS", "CloudWatch", "Auto Scaling", "Elastic Load Balancing", "ECS", "Route 53", "Secrets Manager"],
    application: "TaskFlow runs on EC2 in a custom VPC with encrypted EBS storage.",
  },
  {
    group: "DevOps & CI/CD", signal: "Delivery",
    summary: "Version control, infrastructure as code and container delivery.",
    items: ["Git", "GitHub Actions", "Jenkins", "Docker", "Docker Compose", "Kubernetes", "Terraform", "GHCR"],
    application: "Jenkins tests and deploys TaskFlow. GitHub Actions builds ExamPrep and publishes its image to GHCR.",
  },
  {
    group: "Linux & networking", signal: "Systems",
    summary: "Linux hosts, web servers and network configuration.",
    items: ["Ubuntu Linux", "Bash", "Nginx", "SSH", "TCP/IP", "DNS", "Subnets", "Security groups"],
    application: "I configured the subnet and security groups for TaskFlow and used Nginx to serve ExamPrep.",
  },
  {
    group: "Monitoring", signal: "Observability",
    summary: "Application health, metrics and logs.",
    items: ["Prometheus", "Grafana", "CloudWatch", "Health checks", "Structured logging"],
    application: "I connected TaskFlow’s application metrics to Prometheus and built Grafana dashboards to inspect them.",
  },
  {
    group: "Programming", signal: "Development",
    summary: "API development, testing and scripting.",
    items: ["Python", "FastAPI", "boto3", "Pytest", "SQL", "Bash"],
    application: "I used FastAPI and PostgreSQL for TaskFlow and wrote Python scripts to validate API responses during my HEPL internship.",
  },
  {
    group: "AI & automation", signal: "Workflows",
    summary: "Coding assistants, language models and retrieval workflows.",
    items: ["Cursor", "Claude", "Copilot", "n8n", "RAG systems", "LLM APIs"],
    application: "At HEPL, I built and tested n8n workflows that used language models to call tools for repetitive tasks.",
  },
];

export const internship = {
  role: "AI Intern",
  company: "Hema’s Enterprises Private Limited (HEPL)",
  period: "Feb 2026 – Aug 2026",
  points: [
    "Designed and tested n8n workflows that used LLM tool calling to automate repetitive tasks.",
    "Contributed to an internal retrieval-augmented generation (RAG) system that used REST APIs to find technical documents.",
    "Connected AI agents to internal data sources through MCP and wrote Python scripts to validate API responses.",
  ],
};
