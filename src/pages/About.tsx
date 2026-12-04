import { ArrowLeft, Download } from "lucide-react";
import { Link } from "react-router-dom";

import { internship, projects, resumeUrl, technologies } from "@/profile";

const education = [
  {
    qualification: "Bachelor of Technology in Artificial Intelligence & Data Science",
    institution: "C.K. College of Engineering and Technology, Cuddalore",
    period: "2026",
    result: "CGPA 8.33/10",
  },
  {
    qualification: "Higher Secondary (12th)",
    institution: "Anandhan Memorial Matric HSS",
    result: "87.53%",
  },
  {
    qualification: "Secondary (10th)",
    institution: "Anandhan Memorial Matric HSS",
    result: "84.6%",
  },
];

export default function About() {
  return (
    <div className="about-page">
      <header className="about-nav">
        <Link to="/" className="text-link">
          <ArrowLeft size={16} aria-hidden="true" />
          Home
        </Link>
        <a className="button button-secondary" href={resumeUrl} download>
          Resume <Download size={16} aria-hidden="true" />
        </a>
      </header>

      <main className="about-document">
        <header className="about-intro">
          <p className="section-kicker">About Senthamizhvelan M</p>
          <h1>AWS &amp; DevOps Engineer</h1>
          <p className="about-lede">
            I provision AWS infrastructure with Terraform and build pipelines with Jenkins and GitHub
            Actions. My projects cover the full release, from testing a container to monitoring it on EC2.
          </p>
        </header>

        <section aria-labelledby="about-experience">
          <h2 id="about-experience">Internship experience</h2>
          <ul className="experience-list">
            <li>
              <div><h3>{internship.role}</h3><p>{internship.company}</p></div>
              <span>{internship.period}</span>
              <ul>{internship.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </li>
          </ul>
        </section>

        <section aria-labelledby="about-work">
          <h2 id="about-work">Selected work</h2>
          <ul className="principle-list">
            {projects.map((project) => (
              <li key={project.title}>
                <strong><a className="text-link" href={project.github}>{project.title}</a></strong>
                {project.summary}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="about-education">
          <h2 id="about-education">Education</h2>
          <ul className="education-list">
            {education.map((entry) => (
              <li key={entry.qualification}>
                <div>
                  <h3>{entry.qualification}</h3>
                  <p>{entry.institution}</p>
                </div>
                <dl>
                  {entry.period && (
                    <div>
                      <dt>Year</dt>
                      <dd>{entry.period}</dd>
                    </div>
                  )}
                  <div>
                    <dt>Result</dt>
                    <dd>{entry.result}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="about-skills">
          <h2 id="about-skills">Working stack</h2>
          <dl className="about-skills">
            {technologies.map((group) => (
              <div key={group.group}>
                <dt>{group.group}</dt>
                <dd>{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="about-certifications">
          <h2 id="about-certifications">Certifications</h2>
          <ul className="principle-list">
            <li>AWS Certified Solutions Architect</li>
            <li>DevOps</li>
          </ul>
        </section>

        <section className="about-close" aria-labelledby="about-next">
          <h2 id="about-next">What I’m looking for</h2>
          <p>
            Cloud, DevOps, and Platform engineering opportunities where I can contribute to
            scalable, production-ready infrastructure while continuing to deepen my work in AWS,
            containerization, and reliable CI/CD systems.
          </p>
          <div className="about-actions">
            <a className="button button-primary" href="mailto:senthamizhvelanm@gmail.com">
              Email me
            </a>
            <a className="button button-secondary" href={resumeUrl} download>
              Download resume
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
