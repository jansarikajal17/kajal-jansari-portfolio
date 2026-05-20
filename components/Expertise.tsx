"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Smartphone, Globe, Zap, Layers } from "lucide-react";

const experiences = [
  {
    company: "Objectwin Technology Pvt. Ltd.",
    client: "Client: Wipro",
    location: "Bangalore",
    role: "Senior Frontend Developer",
    period: "Dec 2025 – Apr 2026",
  },
  {
    company: "iGenerate Technology Private Limited",
    location: "Ahmedabad",
    role: "Sr. React Native Developer",
    period: "Dec 2023 – Mar 2025",
  },
  {
    company: "Citrusbug TechnoLabs",
    location: "Ahmedabad",
    role: "Software Engineer",
    period: "Nov 2019 – Dec 2023",
  },
  {
    company: "Milople",
    location: "Bhavnagar",
    role: "Software Engineer Intern",
    period: "June 2019 – Nov 2019",
  },
];

const skills = [
  { icon: <Globe size={20} />, label: "Web Development" },
  { icon: <Smartphone size={20} />, label: "Mobile App Development" },
  { icon: <Zap size={20} />, label: "API Integration" },
  { icon: <Layers size={20} />, label: "Responsive Design" },
];

function ExperienceCard({ exp, index }: { exp: typeof experiences[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" as const }}
      style={{
        display: "flex",
        gap: 20,
        paddingBottom: index < experiences.length - 1 ? 40 : 0,
        position: "relative",
      }}
    >
      {/* Timeline line */}
      {index < experiences.length - 1 && (
        <div style={{
          position: "absolute", left: 19, top: 40, bottom: 0,
          width: 1, background: "var(--border)",
        }} />
      )}
      
      {/* Dot */}
      <div style={{
        width: 40, height: 40, flexShrink: 0,
        background: index === 0 ? "var(--accent-dim)" : "var(--surface)",
        border: `2px solid ${index === 0 ? "var(--accent)" : "var(--border)"}`,
        borderRadius: "50%",
        display: "flex", alignItems: "center", justifyContent: "center",
        position: "relative", zIndex: 1,
      }}>
        <div style={{
          width: 8, height: 8, borderRadius: "50%",
          background: index === 0 ? "var(--accent)" : "var(--text-dim)",
        }} />
      </div>

      <div>
        <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 4, letterSpacing: "0.03em" }}>
          {exp.location}{exp.client ? ` · ${exp.client}` : ""}
        </div>
        <div style={{ fontFamily: "Syne, sans-serif", fontSize: 18, fontWeight: 700, color: "var(--text)", marginBottom: 2 }}>
          {exp.role}
        </div>
        <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 4 }}>{exp.company}</div>
        <div style={{ fontSize: 12, color: "var(--accent)", fontFamily: "Syne, sans-serif", letterSpacing: "0.05em" }}>
          {exp.period}
        </div>
      </div>
    </motion.div>
  );
}

export default function Expertise() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="expertise" style={{ padding: "100px 24px", maxWidth: 1200, margin: "0 auto" }}>
      
      {/* Header */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: "easeOut" as const }}
        style={{ marginBottom: 80 }}
      >
        <div className="section-label" style={{ marginBottom: 16 }}>Core Experience</div>
        <h2 style={{
          fontFamily: "Syne, sans-serif",
          fontSize: "clamp(32px, 5vw, 56px)",
          fontWeight: 800,
          lineHeight: 1.1,
          letterSpacing: "-0.02em",
          maxWidth: 600,
        }}>
          Transforms companies vision into{" "}
          <span style={{ color: "var(--accent)" }}>reality</span>
        </h2>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60 }} className="expertise-grid">
        
        {/* Left: Description + skills */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" as const }}
        >
          <p style={{ fontSize: 16, lineHeight: 1.8, color: "var(--text-muted)", marginBottom: 48, fontWeight: 300 }}>
            I&apos;m dedicated to building high-performance web and mobile applications, combining React and React Native expertise with thoughtful design to deliver fast, scalable, and impactful user experiences.
          </p>

          {/* Skill tags */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 48 }}>
            {skills.map((s) => (
              <motion.div
                key={s.label}
                whileHover={{ scale: 1.05, borderColor: "rgba(200,245,71,0.4)" }}
                style={{
                  display: "flex", alignItems: "center", gap: 10,
                  padding: "12px 20px",
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: 100,
                  color: "var(--text-muted)",
                  fontSize: 14,
                  cursor: "default",
                  transition: "all 0.2s",
                }}
              >
                <span style={{ color: "var(--accent)" }}>{s.icon}</span>
                {s.label}
              </motion.div>
            ))}
          </div>

          <a href="https://calendly.com/jansarikajal17091995/30min" target="_blank" rel="noopener noreferrer" className="btn-primary">
            Book a Call
          </a>
        </motion.div>

        {/* Right: Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" as const }}
        >
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.company} exp={exp} index={i} />
          ))}
        </motion.div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .expertise-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </section>
  );
}
