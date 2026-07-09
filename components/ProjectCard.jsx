"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";

export default function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.a
      href={project.live}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 250, damping: 20 }}
      style={{
        display: "block",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius)",
        overflow: "hidden",
        background: "var(--bg-alt)",
        position: "relative",
      }}
    >
      {/* preview frame */}
      <div
        style={{
          position: "relative",
          aspectRatio: "16 / 10",
          overflow: "hidden",
          borderBottom: "1px solid var(--border)",
          background: "#05070c",
        }}
      >
        <iframe
          src={project.preview}
          title={`${project.title} live preview`}
          loading="lazy"
          style={{
            width: "142%",
            height: "142%",
            border: "none",
            transform: "scale(0.705) translate(0, 0)",
            transformOrigin: "top left",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: hovered
              ? "linear-gradient(180deg, rgba(11,14,20,0) 40%, rgba(11,14,20,0.7) 100%)"
              : "linear-gradient(180deg, rgba(11,14,20,0.1) 0%, rgba(11,14,20,0.55) 100%)",
            transition: "background .3s",
          }}
        />
        <span
          className="font-mono"
          style={{
            position: "absolute",
            top: 14,
            left: 14,
            fontSize: 11,
            color: "var(--text-dim)",
            background: "rgba(11,14,20,0.6)",
            border: "1px solid var(--border)",
            borderRadius: 999,
            padding: "4px 10px",
          }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        <motion.span
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 6 }}
          style={{
            position: "absolute",
            bottom: 14,
            right: 14,
            display: "flex",
            alignItems: "center",
            gap: 6,
            fontSize: 12.5,
            color: "var(--accent)",
          }}
          className="font-mono"
        >
          Live preview <ExternalLink size={13} />
        </motion.span>
      </div>

      <div style={{ padding: 26 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 10,
          }}
        >
          <h3 className="font-display" style={{ fontSize: 20, fontWeight: 600 }}>
            {project.title}
          </h3>
          <motion.span
            animate={{ x: hovered ? 2 : 0, y: hovered ? -2 : 0 }}
            style={{ color: "var(--accent)", flexShrink: 0 }}
          >
            <ArrowUpRight size={20} />
          </motion.span>
        </div>

        <p style={{ color: "var(--text-dim)", fontSize: 14.5, lineHeight: 1.6, marginBottom: 18 }}>
          {project.description}
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono"
              style={{
                fontSize: 11,
                color: "var(--text-dim)",
                border: "1px solid var(--border)",
                borderRadius: 999,
                padding: "4px 10px",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.a>
  );
}
