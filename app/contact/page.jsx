import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export const metadata = {
  title: `Contact — ${siteConfig.name}`,
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <section style={{ paddingTop: 180 }}>
          <div className="container">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "0.9fr 1.1fr",
                gap: 70,
              }}
              className="contact-grid"
            >
              <div>
                <Reveal>
                  <p className="eyebrow" style={{ marginBottom: 20 }}>
                    Contact
                  </p>
                </Reveal>
                <Reveal delay={0.05}>
                  <h1
                    className="font-display"
                    style={{
                      fontSize: "clamp(2.2rem, 5vw, 3.4rem)",
                      letterSpacing: "-0.02em",
                      lineHeight: 1.08,
                      marginBottom: 22,
                    }}
                  >
                    Say hello.
                  </h1>
                </Reveal>
                <Reveal delay={0.1}>
                  <p
                    style={{
                      color: "var(--text-dim)",
                      lineHeight: 1.7,
                      maxWidth: 420,
                      marginBottom: 40,
                    }}
                  >
                    Have a project, an idea, or just want to talk shop? Fill
                    out the form and it'll land straight in my inbox.
                  </p>
                </Reveal>

                <Reveal delay={0.15}>
                  <div style={{ display: "grid", gap: 18 }}>
                    <InfoLine icon={<Mail size={16} />} text={siteConfig.email} />
                    <InfoLine icon={<MapPin size={16} />} text={siteConfig.location} />
                  </div>
                </Reveal>
              </div>

              <Reveal delay={0.1}>
                <div
                  style={{
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius)",
                    background: "var(--bg-alt)",
                    padding: 36,
                  }}
                >
                  <ContactForm />
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      <style>{`
        @media (max-width: 860px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}

function InfoLine({ icon, text }) {
  return (
    <div
      className="font-mono"
      style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 13.5, color: "var(--text-dim)" }}
    >
      <span style={{ color: "var(--accent)" }}>{icon}</span>
      {text}
    </div>
  );
}
