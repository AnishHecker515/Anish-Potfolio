"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

/**
 * MagneticButton — the button's contents subtly follow the cursor
 * when hovered, snapping back on mouse leave. Classic "react-bits"
 * micro-interaction.
 */
export default function MagneticButton({
  children,
  onClick,
  href,
  className = "",
  style = {},
  strength = 0.35,
  type = "button",
}) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * strength;
    const y = (e.clientY - rect.top - rect.height / 2) * strength;
    setPos({ x, y });
  };

  const handleMouseLeave = () => setPos({ x: 0, y: 0 });

  const Comp = href ? motion.a : motion.button;

  return (
    <Comp
      ref={ref}
      href={href}
      type={href ? undefined : type}
      target={href ? "_blank" : undefined}
      rel={href ? "noopener noreferrer" : undefined}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 150, damping: 12, mass: 0.3 }}
      className={className}
      style={{ cursor: "pointer", ...style }}
    >
      {children}
    </Comp>
  );
}
