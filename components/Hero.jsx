"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import SplitText from "./SplitText";
import MagneticButton from "./MagneticButton";
import { siteConfig } from "@/lib/siteConfig";

// Three.js touches the DOM/canvas — load client-side only.
const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false });

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "160px 0 100px",
        overflow: "hidden",
      }}
    >
      <HeroCanvas />

      {/* gradient wash so text stays legible over the particles */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(60% 50% at 30% 40%, rgba(11,14,20,0.55) 0%, rgba(11,14,20,0.92) 75%)",
          zIndex: 1,
        }}
        aria-hidden="true"
      />

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="eyebrow"
          style={{ marginBottom: 28 }}
        >
          {siteConfig.role} · {siteConfig.location}
        </motion.p>

        <h1
          className="font-display"
          style={{
            fontSize: "clamp(2.6rem, 7vw, 5.6rem)",
            fontWeight: 700,
            lineHeight: 1.02,
            letterSpacing: "-0.03em",
            maxWidth: 900,
          }}
        >
          <SplitText text={siteConfig.name} delay={0.2} />
          <br />
          <span style={{ color: "var(--text-dim)" }}>
            <SplitText text="builds interfaces" delay={0.55} />
          </span>
          <br />
          <span style={{ color: "var(--accent)" }}>
            <SplitText text="that move." delay={0.9} />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 0.6 }}
          style={{
            marginTop: 32,
            maxWidth: 520,
            fontSize: 17,
            lineHeight: 1.65,
            color: "var(--text-dim)",
          }}
        >
          {siteConfig.tagline} Currently at{" "}
          <strong style={{ color: "var(--text)" }}>Goodpegg</strong>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          style={{ display: "flex", gap: 16, marginTop: 44, flexWrap: "wrap" }}
        >
          <MagneticButton
            href="/#projects"
            className="font-mono"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "var(--accent)",
              color: "#04120f",
              padding: "14px 26px",
              borderRadius: 999,
              fontSize: 13.5,
              fontWeight: 600,
            }}
          >
            View Projects <ArrowUpRight size={16} />
          </MagneticButton>

          <MagneticButton
            href="/contact"
            className="font-mono"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              border: "1px solid var(--border-strong)",
              color: "var(--text)",
              padding: "14px 26px",
              borderRadius: 999,
              fontSize: 13.5,
            }}
          >
            Get in touch
          </MagneticButton>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 2,
          color: "var(--text-dim)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
        }}
      >
        <span className="font-mono" style={{ fontSize: 11, letterSpacing: "0.1em" }}>
          SCROLL
        </span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </motion.span>
      </motion.a>
    </section>
  );
}
