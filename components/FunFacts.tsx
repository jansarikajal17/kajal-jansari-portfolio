"use client";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useEffect } from "react";

function Counter({ target, suffix = "+" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { duration: 1800, bounce: 0 });
  const display = useTransform(spring, (v) => Math.round(v).toString());
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) motionVal.set(target);
  }, [inView, motionVal, target]);

  return (
    <span ref={ref} style={{ display: "inline-block" }}>
      <motion.span>{display}</motion.span>
      {suffix}
    </span>
  );
}

const stats = [
  { value: 6, label: "Years of experience", suffix: "+" },
  { value: 30, label: "Projects Worked on", suffix: "+" },
  { value: 10, label: "Technologies Expert", suffix: "+" },
];

const testimonials = [
  {
    role: "Front-end Developer",
    quote: "Kajal was a fantastic team member to work with. She is sincere, hardworking, and always ready to take on new challenges. Her positive attitude and dependable nature made a real difference to our team.",
    company: "iGenerate Technology Pvt. Ltd.",
  },
  {
    role: "Software Engineer",
    quote: "Working with Kajal was a great experience. She is sincere, professional, and always committed to delivering her best work. Her positive attitude and dedication made her an important part of the team.",
    company: "Citrusbug Technolabs",
  },
];

export default function FunFacts() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section style={{ padding: "100px 24px", background: "var(--bg-2)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        
        {/* Section label */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 80 }}
        >
          <div className="section-label" style={{ marginBottom: 16 }}>Fun Facts</div>
          <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.02em", maxWidth: 600, margin: "0 auto" }}>
            I specialize in developing scalable & high-performance solutions
          </h2>
        </motion.div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, marginBottom: 80 }} className="stats-grid">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" as const }}
              style={{
                textAlign: "center",
                padding: "40px 24px",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: 20,
              }}
            >
              <div style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(48px, 6vw, 72px)", fontWeight: 800, color: "var(--accent)", lineHeight: 1, marginBottom: 12 }}>
                <Counter target={s.value} suffix={s.suffix} />
              </div>
              <div style={{ fontSize: 14, color: "var(--text-muted)", letterSpacing: "0.02em" }}>{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }} className="testimonials-grid">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.company}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 + i * 0.15, ease: "easeOut" as const }}
              style={{
                padding: 32,
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: 20,
              }}
            >
              <div style={{ fontSize: 36, marginBottom: 20, color: "var(--accent)", fontFamily: "Georgia, serif", lineHeight: 1 }}>&ldquo;</div>
              <div style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--accent)", fontFamily: "Syne, sans-serif", marginBottom: 16 }}>
                / {t.role}
              </div>
              <p style={{ fontSize: 15, lineHeight: 1.75, color: "var(--text-muted)", fontStyle: "italic", marginBottom: 24, fontWeight: 300 }}>
                &ldquo;{t.quote}&rdquo;
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 36, height: 36, background: "var(--accent-dim)", borderRadius: "50%", border: "1px solid rgba(200,245,71,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 14, fontWeight: 700, fontFamily: "Syne, sans-serif", color: "var(--accent)" }}>
                    {t.company[0]}
                  </span>
                </div>
                <div style={{ fontFamily: "Syne, sans-serif", fontSize: 13, fontWeight: 600, color: "var(--text)" }}>
                  {t.company}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .stats-grid { grid-template-columns: 1fr !important; }
          .testimonials-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 500px) {
          .stats-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
