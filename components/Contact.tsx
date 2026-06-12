"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Phone, Send } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
  };

  return (
    <section id="contact" style={{ padding: "100px 24px", maxWidth: 1200, margin: "0 auto" }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: "easeOut" as const }}
        style={{ marginBottom: 60 }}
      >
        <div className="section-label" style={{ marginBottom: 16 }}>Let&apos;s talk for your project done</div>
        <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(28px, 4vw, 52px)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.02em", maxWidth: 560 }}>
          Let&apos;s bring great ideas to{" "}
          <span style={{ color: "var(--accent)" }}>life together!</span>
        </h2>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 48, alignItems: "start" }} className="contact-grid">
        
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" as const }}
        >
          <p style={{ fontSize: 15, lineHeight: 1.8, color: "var(--text-muted)", marginBottom: 40, fontWeight: 300 }}>
            Have an idea or project in mind? Let&apos;s collaborate or work together — reach out via the form, and I&apos;ll respond within 48 hours.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {[
              { icon: <Mail size={16} />, label: "jansarikajal17091995@gmail.com", href: "mailto:jansarikajal17091995@gmail.com" },
              // { icon: <Phone size={16} />, label: "+91 9687209116", href: "tel:+919687209116" },
            ].map((c) => (
              <a key={c.label} href={c.href}
                style={{
                  display: "flex", alignItems: "center", gap: 14,
                  color: "var(--text-muted)", textDecoration: "none",
                  fontSize: 14, transition: "color 0.2s",
                }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--accent)")}
                onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}
              >
                <div style={{ width: 36, height: 36, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--accent)", flexShrink: 0 }}>
                  {c.icon}
                </div>
                {c.label}
              </a>
            ))}
          </div>

          <div style={{ marginTop: 48, padding: 24, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <div style={{ width: 8, height: 8, background: "var(--accent)", borderRadius: "50%" }} />
              <span style={{ fontSize: 12, color: "var(--accent)", fontFamily: "Syne, sans-serif", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                Available Now
              </span>
            </div>
            <p style={{ fontSize: 13, color: "var(--text-muted)", lineHeight: 1.6 }}>
              Open to freelance and full-time roles in React / React Native development.
            </p>
          </div>
        </motion.div>

        {/* Right: Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" as const }}
          style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 24, padding: 40 }}
        >
          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ textAlign: "center", padding: "40px 0" }}
            >
              <div style={{ fontSize: 56, marginBottom: 20 }}>✉️</div>
              <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 24, fontWeight: 700, marginBottom: 12 }}>Message Sent!</h3>
              <p style={{ color: "var(--text-muted)", fontSize: 14 }}>I&apos;ll get back to you within 48 hours.</p>
            </motion.div>
          ) : (
            <>
              <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 20, fontWeight: 700, marginBottom: 28 }}>Send a message</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <input
                  placeholder="Your Name"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                />
                <input
                  placeholder="Phone Number (optional)"
                  value={form.phone}
                  onChange={e => setForm({ ...form, phone: e.target.value })}
                />
                <textarea
                  placeholder="Your Message"
                  rows={5}
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  style={{ resize: "vertical" as const }}
                />
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSubmit}
                  disabled={loading}
                  className="btn-primary"
                  style={{ justifyContent: "center", opacity: loading ? 0.7 : 1 }}
                >
                  {loading ? "Sending..." : "Submit Now"} <Send size={14} />
                </motion.button>
              </div>
            </>
          )}
        </motion.div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
