import { Download } from "lucide-react";
import { resumeUrl } from "@/profile";
import { Link } from "react-router-dom";

const capabilities = [
  {
    title: "AWS Infrastructure",
    detail: "Provisioning EC2 instances, networking and encrypted storage with Terraform.",
  },
  {
    title: "CI/CD Automation",
    detail: "Testing code, building images and deploying to AWS with Jenkins and GitHub Actions.",
  },
  {
    title: "Containerization",
    detail: "Running multi-service applications with Docker Compose and packaging releases with multi-stage builds.",
  },
  {
    title: "Infrastructure Monitoring",
    detail: "Tracking application health with Prometheus, Grafana and CloudWatch.",
  },
];

const skills = ["AWS", "Docker", "Terraform", "GitHub Actions", "Jenkins", "Linux", "Prometheus", "Grafana", "Python"];

export default function FrontendDeveloperSection() {
  return (
    <section className="expertise-section" aria-labelledby="expertise-title">
      <div className="expertise-heading">
        <p className="section-kicker">Available for Cloud & DevOps opportunities</p>
        <h2 id="expertise-title">From provisioning to deployment.</h2>
        <p>
          I use Terraform to define cloud resources, CI pipelines to test each release, and dashboards to see how an application behaves after deployment.
        </p>
        <div className="expertise-actions">
          <Link className="button button-primary" to="/about">
            About me
          </Link>
          <a className="button button-secondary" href={resumeUrl} download>
            Resume <Download size={16} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="expertise-proof">
        <div className="capability-list">
          {capabilities.map((capability) => (
            <article key={capability.title} className="capability-item">
              <h3>{capability.title}</h3>
              <p>{capability.detail}</p>
            </article>
          ))}
        </div>
        <ul className="skill-list" aria-label="Primary technologies">
          {skills.map((skill) => <li key={skill}>{skill}</li>)}
        </ul>


      </div>
    </section>
  );
}
