"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { siteConfig } from "@/lib/siteConfig";

export default function Skills() {
  return (
    <section id="skills" style={{ background: "var(--bg-alt)" }}>
      <div className="container">
        <Reveal>
          <p className="eyebrow" style={{ marginBottom: 20 }}>
            02 · Skills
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
            Tools I reach for.
          </h2>
        </Reveal>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            columnGap: 60,
            rowGap: 28,
          }}
          className="skills-grid"
        >
          {siteConfig.skills.map((skill, i) => (
            <Reveal key={skill.name} delay={0.03 * i}>
              <div>
                <div
                  className="font-mono"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 10,
                    fontSize: 13,
                  }}
                >
                  <span>{skill.name}</span>
                  <span style={{ color: "var(--text-dim)" }}>{skill.level}%</span>
                </div>
                <div
                  style={{
                    height: 4,
                    borderRadius: 999,
                    background: "var(--border)",
                    overflow: "hidden",
                  }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      height: "100%",
                      borderRadius: 999,
                      background:
                        "linear-gradient(90deg, var(--accent), var(--accent-2))",
                    }}
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 640px) {
          .skills-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
