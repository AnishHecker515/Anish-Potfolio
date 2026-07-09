'use client';

import { Github, Linkedin, Twitter, Mail } from "lucide-react";
import Reveal from "./Reveal";
import MagneticButton from "./MagneticButton";
import { siteConfig } from "@/lib/siteConfig";

export default function Footer() {
  return (
    <footer style={{ padding: "120px 0 40px", position: "relative" }} id="contact-cta">
      <div className="container">
        <Reveal>
          <p className="eyebrow" style={{ marginBottom: 24 }}>
            05 · Contact
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(2.2rem, 6vw, 4.2rem)",
              letterSpacing: "-0.02em",
              lineHeight: 1.05,
              maxWidth: 800,
              marginBottom: 40,
            }}
          >
            Let&apos;s build something
            <br />
            <span style={{ color: "var(--accent)" }}>worth shipping.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <MagneticButton
            href="/contact"
            className="font-mono"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              background: "var(--accent)",
              color: "#04120f",
              padding: "16px 30px",
              borderRadius: 999,
              fontSize: 14,
              fontWeight: 600,
              marginBottom: 70,
            }}
          >
            <Mail size={16} /> Send a message
          </MagneticButton>
        </Reveal>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: 28,
            borderTop: "1px solid var(--border)",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <p className="font-mono" style={{ fontSize: 12.5, color: "var(--text-dim)" }}>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>

          <div style={{ display: "flex", gap: 18 }}>
            <SocialIcon href={siteConfig.social.github} label="GitHub">
              <Github size={17} />
            </SocialIcon>
            <SocialIcon href={siteConfig.social.linkedin} label="LinkedIn">
              <Linkedin size={17} />
            </SocialIcon>
            <SocialIcon href={siteConfig.social.twitter} label="Twitter">
              <Twitter size={17} />
            </SocialIcon>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      style={{ color: "var(--text-dim)", transition: "color .2s" }}
      onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
      onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-dim)")}
    >
      {children}
    </a>
  );
}
