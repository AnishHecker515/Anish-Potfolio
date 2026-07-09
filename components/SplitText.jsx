"use client";

import { motion } from "framer-motion";

/**
 * SplitText — animates text in word-by-word (or char-by-char) on mount.
 * A classic "react-bits" style text reveal, built on Framer Motion.
 */
export default function SplitText({
  text,
  as: Tag = "span",
  className = "",
  delay = 0,
  by = "word", // "word" | "char"
  stagger = 0.06,
}) {
  const pieces = by === "char" ? text.split("") : text.split(" ");

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const item = {
    hidden: { y: "110%", opacity: 0 },
    visible: {
      y: "0%",
      opacity: 1,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.span
      className={className}
      style={{ display: "inline-block" }}
      initial="hidden"
      animate="visible"
      variants={container}
      aria-label={text}
    >
      {pieces.map((piece, i) => (
        <span
          key={i}
          style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top" }}
        >
          <motion.span variants={item} style={{ display: "inline-block" }}>
            {piece === "" ? "\u00A0" : piece}
            {by === "word" && i < pieces.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
