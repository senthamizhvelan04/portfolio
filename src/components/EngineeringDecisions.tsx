export default function EngineeringDecisions() {
  const decisions = [
    {
      title: "Test the running container",
      answer: "A passing unit test tells me the code works in isolation. TaskFlow’s Jenkins pipeline also starts the built container and runs a smoke test before deployment.",
      project: "TaskFlow",
    },
    {
      title: "Keep question generation available",
      answer: "ExamPrep switches to a second model when a provider hits a rate limit. The requested question type and difficulty still guide the prompt.",
      project: "ExamPrep",
    },
  ];

  return (
    <section className="decisions-section" aria-labelledby="decisions-title">
      <div className="decisions-header">
        <p className="section-kicker">Engineering thinking</p>
        <h2 id="decisions-title">Why I built it that way.</h2>
        <p>Two failure cases shaped how I built and tested these projects.</p>
      </div>

      <div className="decisions-grid">
        {decisions.map((decision, index) => (
          <article key={index} className="decision-card">
            <h3>{decision.title}</h3>
            <p>{decision.answer}</p>
            <span className="decision-project">{decision.project}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
