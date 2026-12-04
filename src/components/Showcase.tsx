import { ChevronRight, Github } from "lucide-react";
import { KeyboardEvent, useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";

import ProjectPreview from "./ProjectPreview";
import { projects, technologies } from "@/profile";

type TabId = "projects" | "tech";

const tabs: { id: TabId; label: string }[] = [
  { id: "projects", label: "Projects" },
  { id: "tech", label: "Tech stack" },
];

function ProjectCard({ project, index }: { project: (typeof projects)[number]; index: number }) {
  return (
    <article className={"project-card project-card-" + (index + 1)} id={project.title.toLowerCase()}>
      <div className="project-visual">
        <ProjectPreview image={project.image} alt={project.alt} />
      </div>
      <div className="project-content">
        <p className="project-label">{project.label}</p>
        <h3>{project.title}</h3>
        <p className="project-summary">{project.summary}</p>
        <div className="project-highlights">
          <ul>{project.highlights.map((item) => <li key={item}><span aria-hidden="true" />{item}</li>)}</ul>
        </div>
        <div className="project-footer">
          <ul aria-label={project.title + " technologies"}>
            {project.tech.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <div className="project-links">
            <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={project.title + " source code on GitHub"}>
              <Github size={16} aria-hidden="true" /> Source code
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ShowcaseSection() {
  const [activeTab, setActiveTab] = useState<TabId>("projects");
  const [activeTechnologyIndex, setActiveTechnologyIndex] = useState(0);

  useEffect(() => {
    // Re-initialize EVE if React remounts the component (e.g. StrictMode or hot reload)
    if (typeof window !== "undefined" && (window as any).initEve) {
        setTimeout(() => (window as any).initEve(), 50);
    }
  }, []);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeTechnology = technologies[activeTechnologyIndex];

  const selectTab = (id: TabId, index?: number) => {
    setActiveTab(id);
    if (typeof index === "number") {
      tabRefs.current[index]?.focus({ preventScroll: true });
    }
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();

    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = tabs.length - 1;

    selectTab(tabs[next].id, next);
  };

  return (
    <section className="showcase-section" aria-labelledby="showcase-title">
      <div className="section-heading showcase-heading">
        <div>
          <p className="section-kicker">Selected work</p>
          <h2 id="showcase-title">Projects on AWS.</h2>
        </div>
        <p>
          Explore the infrastructure and delivery pipelines behind TaskFlow and ExamPrep.
        </p>
        
        <div className="eve-3d-wrapper showcase-id-card" style={{ position: 'relative', gridArea: 'showcase-card', minWidth: 0, height: '400px', isolation: 'isolate' }}>
            <div id="eve-3d-container" className="eve-3d-container" style={{ width: '100%', height: '100%', cursor: 'grab' }}></div>
            <div className="eve-label" style={{ position: 'absolute', top: '16px', left: '16px', zIndex: 10, color: 'rgba(255,255,255,0.85)' }}>
                <span className="eve-label-dot"></span>
                EVE — Portfolio Guide
            </div>
            <div className="eve-actions" style={{ position: 'absolute', bottom: '20px', left: '50%', transform: 'translateX(-50%)', zIndex: 10, display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
                <a href="#showcase" className="eve-action-btn" onClick={() => { if ((window as any).eveAnimate) (window as any).eveAnimate('wave'); }}>Projects</a>
                <a href="#decisions" className="eve-action-btn" onClick={() => { if ((window as any).eveAnimate) (window as any).eveAnimate('wave'); }}>Engineering</a>
                <Link to="/about" className="eve-action-btn" onClick={() => { if ((window as any).eveAnimate) (window as any).eveAnimate('wave'); }}>About</Link>
                <a href="#contact" className="eve-action-btn" onClick={() => { if ((window as any).eveAnimate) (window as any).eveAnimate('wave'); }}>Contact</a>
            </div>
        </div>
        <div className="showcase-tabs" role="tablist" aria-label="Portfolio content">
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              ref={(element) => { tabRefs.current[index] = element; }}
              id={"tab-" + tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls={"panel-" + tab.id}
              tabIndex={activeTab === tab.id ? 0 : -1}
              onClick={() => selectTab(tab.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>


      <div
        id={"panel-" + activeTab}
        role="tabpanel"
        aria-labelledby={"tab-" + activeTab}
        className="showcase-panel"
      >
        {activeTab === "projects" ? (
          <div className="project-grid">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        ) : (
          <div className="technology-workbench">
            <div className="technology-layout">
              <div className="technology-rail technology-card" role="group" aria-label="Technology disciplines">
                {technologies.map((technology, index) => (
                  <button
                    key={technology.group}
                    type="button"
                    aria-pressed={activeTechnologyIndex === index}
                    aria-controls="technology-focus"
                    onClick={() => setActiveTechnologyIndex(index)}
                  >
                    <span className="technology-rail-copy">
                      <strong>{technology.group}</strong>
                      <small>{technology.signal}</small>
                    </span>
                    <span className="technology-rail-meta">{technology.items.length} tools</span>
                    <ChevronRight size={18} aria-hidden="true" />
                  </button>
                ))}
              </div>

              <section
                key={activeTechnology.group}
                id="technology-focus"
                className="technology-focus technology-card"
                aria-live="polite"
              >
                <header>
                  <p>{activeTechnology.signal}</p>
                  <h3>{activeTechnology.group}</h3>
                  <span>{activeTechnology.summary}</span>
                </header>

                <ul className="technology-capabilities">
                  {activeTechnology.items.map((item) => (
                    <li key={item}>
                      <span aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>

                <footer className="technology-application">
                  <p>Where it fits</p>
                  <span>{activeTechnology.application}</span>
                </footer>
              </section>
            </div>


          </div>
        )}
      </div>
    </section>
  );
}