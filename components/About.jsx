'use client';

import Reveal from "./Reveal";
import { siteConfig } from "@/lib/siteConfig";

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <Reveal>
          <p className="eyebrow" style={{ marginBottom: 20 }}>
            01 · About
          </p>
        </Reveal>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.1fr 0.9fr",
            gap: 60,
            alignItems: "start",
          }}
          className="about-grid"
        >
          <Reveal delay={0.05}>
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(1.8rem, 3.4vw, 2.6rem)",
                lineHeight: 1.25,
                letterSpacing: "-0.01em",
                maxWidth: 620,
              }}
            >
              {siteConfig.about}
            </h2>
          </Reveal>

          <Reveal delay={0.15}>
            <div
              style={{
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
                padding: 28,
                background: "var(--bg-alt)",
              }}
              className="font-mono"
            >
              <InfoRow label="Based in" value={siteConfig.location} />
              <InfoRow label="Currently at" value="Goodpegg" />
              <InfoRow label="Focus" value="React · Next.js · Three.js" />
              <InfoRow label="Email" value={siteConfig.email} last />
            </div>
          </Reveal>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 820px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

function InfoRow({ label, value, last }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        gap: 12,
        padding: "14px 0",
        borderBottom: last ? "none" : "1px solid var(--border)",
        fontSize: 13,
      }}
    >
      <span style={{ color: "var(--text-dim)" }}>{label}</span>
      <span style={{ color: "var(--text)", textAlign: "right" }}>{value}</span>
    </div>
  );
}
