import { internship } from "@/profile";

const stats = [
  { value: "5 stages", label: "TaskFlow’s Jenkins pipeline" },
  { value: "≈40%", label: "less time on TaskFlow setup and validation with AI coding tools" },
  { value: "<60 sec", label: "ExamPrep deployment to EC2" },
];

export default function ProofBar() {
  return (
    <section className="proof-bar" aria-label="Engineering proof">
      <div className="proof-bar-metrics">
        <h2 className="proof-bar-headline">Project outcomes.</h2>
        <div className="proof-bar-grid">
          {stats.map((stat) => (
            <div key={stat.label} className="proof-bar-stat">
              <div className="proof-bar-stat-value">{stat.value}</div>
              <div className="proof-bar-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="proof-bar-experience">
        <div className="section-kicker">Professional experience</div>
        <div className="proof-bar-experience-header">
          <h3 className="proof-bar-experience-role">{internship.role} · HEPL</h3>
          <span className="proof-bar-experience-period">{internship.period}</span>
        </div>
        <ul className="proof-bar-experience-list">
          {internship.points.map((point) => <li key={point}>{point}</li>)}
        </ul>
      </div>
    </section>
  );
}
