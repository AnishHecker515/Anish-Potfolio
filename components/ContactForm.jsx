"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, XCircle, Loader2 } from "lucide-react";
import MagneticButton from "./MagneticButton";

const initialForm = { name: "", email: "", subject: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "grid", gap: 22 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }} className="form-row">
        <Field
          label="Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Jane Doe"
          required
        />
        <Field
          label="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="jane@company.com"
          required
        />
      </div>

      <Field
        label="Subject"
        name="subject"
        value={form.subject}
        onChange={handleChange}
        placeholder="Project inquiry"
        required
      />

      <Field
        label="Message"
        name="message"
        as="textarea"
        rows={6}
        value={form.message}
        onChange={handleChange}
        placeholder="Tell me a bit about what you're looking for..."
        required
      />

      <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 8 }}>
        <MagneticButton
          type="submit"
          className="font-mono"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            background: "var(--accent)",
            color: "#04120f",
            padding: "15px 28px",
            borderRadius: 999,
            fontSize: 13.5,
            fontWeight: 600,
            opacity: status === "loading" ? 0.7 : 1,
          }}
        >
          {status === "loading" ? (
            <>
              <Loader2 size={16} className="spin" /> Sending...
            </>
          ) : (
            <>
              Send message <Send size={15} />
            </>
          )}
        </MagneticButton>

        <AnimatePresence mode="wait">
          {status === "success" && (
            <StatusNote key="ok" icon={<CheckCircle2 size={16} />} color="var(--accent)">
              Message sent — I&apos;ll get back to you soon.
            </StatusNote>
          )}
          {status === "error" && (
            <StatusNote key="err" icon={<XCircle size={16} />} color="#f87171">
              {errorMsg}
            </StatusNote>
          )}
        </AnimatePresence>
      </div>

      <style jsx>{`
        @media (max-width: 640px) {
          .form-row {
            grid-template-columns: 1fr !important;
          }
        }
        :global(.spin) {
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </form>
  );
}

function Field({ label, as = "input", ...props }) {
  const Comp = as;
  return (
    <label style={{ display: "grid", gap: 8 }}>
      <span className="font-mono" style={{ fontSize: 12, color: "var(--text-dim)" }}>
        {label}
      </span>
      <Comp
        {...props}
        style={{
          background: "var(--bg-alt)",
          border: "1px solid var(--border)",
          borderRadius: 10,
          padding: "13px 16px",
          color: "var(--text)",
          fontSize: 14.5,
          fontFamily: "inherit",
          resize: as === "textarea" ? "vertical" : undefined,
          width: "100%",
        }}
      />
    </label>
  );
}

function StatusNote({ icon, color, children }) {
  return (
    <motion.span
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0 }}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        fontSize: 13.5,
        color,
      }}
    >
      {icon}
      {children}
    </motion.span>
  );
}
