'use client';

import Reveal from "./Reveal";
import { siteConfig } from "@/lib/siteConfig";

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <Reveal>
          <p className="eyebrow" style={{ marginBottom: 20 }}>
            03 · Experience
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(1.8rem, 3.4vw, 2.6rem)",
              letterSpacing: "-0.01em",
              marginBottom: 56,
              maxWidth: 620,
            }}
          >
            Where I&apos;ve worked.
          </h2>
        </Reveal>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {siteConfig.experience.map((job, i) => (
            <Reveal key={job.company} delay={0.05 * i}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "180px 1fr",
                  gap: 32,
                  padding: "36px 0",
                  borderTop: "1px solid var(--border)",
                }}
                className="exp-row"
              >
                <div className="font-mono" style={{ fontSize: 13, color: "var(--text-dim)" }}>
                  {job.period}
                  <div
                    style={{
                      marginTop: 8,
                      display: "inline-block",
                      fontSize: 11,
                      letterSpacing: "0.06em",
                      color: "var(--accent)",
                      border: "1px solid var(--accent-soft)",
                      background: "var(--accent-soft)",
                      borderRadius: 999,
                      padding: "3px 10px",
                    }}
                  >
                    {job.duration}
                  </div>
                </div>

                <div>
                  <h3
                    className="font-display"
                    style={{ fontSize: 22, fontWeight: 600, marginBottom: 4 }}
                  >
                    {job.role}
                  </h3>
                  <p style={{ color: "var(--accent)", fontSize: 14, marginBottom: 16 }}>
                    {job.company}
                  </p>
                  <p style={{ color: "var(--text-dim)", lineHeight: 1.7, maxWidth: 640 }}>
                    {job.description}
                  </p>

                  {job.highlights?.length > 0 && (
                    <ul style={{ marginTop: 16, display: "grid", gap: 8 }}>
                      {job.highlights.map((h) => (
                        <li
                          key={h}
                          style={{
                            display: "flex",
                            gap: 10,
                            fontSize: 14,
                            color: "var(--text-dim)",
                            lineHeight: 1.5,
                          }}
                        >
                          <span style={{ color: "var(--accent)" }}>—</span>
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 640px) {
          .exp-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
