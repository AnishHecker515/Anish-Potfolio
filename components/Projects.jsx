'use client';

import Reveal from "./Reveal";
import ProjectCard from "./ProjectCard";
import { siteConfig } from "@/lib/siteConfig";

export default function Projects() {
  return (
    <section id="projects" style={{ background: "var(--bg-alt)" }}>
      <div className="container">
        <Reveal>
          <p className="eyebrow" style={{ marginBottom: 20 }}>
            04 · Projects
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(1.8rem, 3.4vw, 2.6rem)",
              letterSpacing: "-0.01em",
              marginBottom: 12,
              maxWidth: 620,
            }}
          >
            Selected work.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p style={{ color: "var(--text-dim)", marginBottom: 56, maxWidth: 520 }}>
            Live, deployed builds — including Three.js-driven interactive
            experiences. Click through for the real, live site.
          </p>
        </Reveal>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 28,
          }}
          className="projects-grid"
        >
          {siteConfig.projects.map((project, i) => (
            <Reveal key={project.title} delay={0.08 * i}>
              <ProjectCard project={project} index={i} />
            </Reveal>
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 780px) {
          .projects-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
