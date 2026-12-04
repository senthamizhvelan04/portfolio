import { ArrowUpRight, Box, Cloud, FlaskConical, GitBranch, HeartPulse, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Route, Routes, Link } from "react-router-dom";

import FrontendDeveloperSection from "@/components/FrontendDeveloperSection";
import Showcase from "@/components/Showcase";
import ContactSection from "@/components/ContactSection";
import ScrollFlow from "@/components/ScrollFlow";
import ProofBar from "@/components/ProofBar";
import EngineeringDecisions from "@/components/EngineeringDecisions";
import About from "@/pages/About";
import { resumeUrl } from "@/profile";

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio-shell">
      <header className="site-nav">
        <a className="site-wordmark" href="#home" aria-label="Senthamizhvelan portfolio home">
          <span aria-hidden="true">S</span>
          <span>SENTHAMIZHVELAN M</span>
        </a>

        <a className="nav-primary-link" href="#showcase">
          View projects
        </a>

        <button
          className="nav-menu-button"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </header>

      {menuOpen && (
        <nav id="mobile-navigation" className="mobile-navigation" aria-label="Mobile navigation">
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>Expertise</a>
          <a href="#showcase" onClick={closeMenu}>Projects</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <Link to="/about" onClick={closeMenu}>About me</Link>
        </nav>
      )}

      <main>
        <section id="home" className="hero-section" aria-labelledby="hero-title">

          <div className="hero-content">
            <div className="hero-bio">
              <p className="hero-role">AWS &amp; DevOps Engineer</p>
              <h1 id="hero-title" className="hero-name" aria-label="Senthamizhvelan M, also known as Thamizh">
                <span className="hero-name-solid">THA</span><span className="hero-name-outline">MIZH</span>
              </h1>
              <p className="hero-statement">
                I’m Senthamizhvelan M. I build AWS infrastructure with Terraform and automate how
                applications are tested, shipped and monitored.
              </p>
              <div className="expertise-actions">
                <a className="button button-primary" href="#showcase">Explore projects</a>
                <a className="button button-secondary" href={resumeUrl} download>Download résumé</a>
              </div>
            </div>
            <figure className="hero-pipeline">
              <figcaption>
                <span className="pipeline-project">TaskFlow</span>
                <span>Jenkins pipeline</span>
              </figcaption>
              <ol>
                {[
                  { name: "Check out source", detail: "Git", icon: GitBranch },
                  { name: "Run automated tests", detail: "Pytest", icon: FlaskConical },
                  { name: "Build the image", detail: "Docker", icon: Box },
                  { name: "Smoke-test container", detail: "Health check", icon: HeartPulse },
                  { name: "Deploy application", detail: "AWS EC2", icon: Cloud },
                ].map(({ name, detail, icon: Icon }) => (
                  <li key={name}>
                    <Icon size={20} aria-hidden="true" /><strong>{name}</strong><span>{detail}</span>
                  </li>
                ))}
              </ol>
              <a href="https://github.com/senthamizhvelan04/taskflow-devops/blob/main/Jenkinsfile">Read the Jenkinsfile</a>
            </figure>
          </div>
        </section>

        <section className="intro-rail" aria-label="Introduction">
          <p>Open to AWS infrastructure and DevOps engineering roles.</p>
          <div className="intro-links">
            <a href="mailto:senthamizhvelanm@gmail.com">Email</a>
            <a href="https://github.com/senthamizhvelan04" target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </section>

        <ProofBar />

        <section id="about">
          <FrontendDeveloperSection />
        </section>

        <section id="showcase">
          <Showcase />
        </section>

        <section id="decisions">
          <EngineeringDecisions />
        </section>

        <section id="contact">
          <ContactSection />
        </section>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <>
      <ScrollFlow />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  );
}