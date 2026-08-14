"use client";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";

const techLogos = [
  { name: "React", icon: "⚛️" },
  { name: "React Native", icon: "📱" },
  { name: "TypeScript", icon: "🔷" },
  { name: "Next.js", icon: "▲" },
  { name: "Node.js", icon: "🟢" },
  { name: "Tailwind", icon: "🎨" },
  { name: "GraphQL", icon: "◈" },
  { name: "Redux", icon: "🔄" },
  { name: "Expo", icon: "⬡" },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

export default function Hero() {
  return (
    <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "120px 24px 80px", position: "relative", overflow: "hidden", maxWidth: 1200, margin: "0 auto" }}>
      
      {/* Background glow */}
      <div style={{
        position: "absolute", top: "30%", right: "-10%", width: 500, height: 500,
        background: "radial-gradient(circle, rgba(200,245,71,0.08) 0%, transparent 70%)",
        borderRadius: "50%", pointerEvents: "none", zIndex: 0,
      }} />
      <div style={{
        position: "absolute", bottom: "10%", left: "-5%", width: 350, height: 350,
        background: "radial-gradient(circle, rgba(200,245,71,0.04) 0%, transparent 70%)",
        borderRadius: "50%", pointerEvents: "none", zIndex: 0,
      }} />

      <motion.div variants={container} initial="hidden" animate="show" style={{ position: "relative", zIndex: 1 }}>
        
        {/* Badge */}
        <motion.div variants={item} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32 }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 8, padding: "6px 14px 6px 8px",
            background: "var(--accent-dim)", border: "1px solid rgba(200,245,71,0.3)",
            borderRadius: 100,
          }}>
            <div style={{ width: 8, height: 8, background: "var(--accent)", borderRadius: "50%", animation: "pulse 2s infinite" }} />
            <span style={{ fontFamily: "Syne, sans-serif", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--accent)" }}>
              Available for Opportunities
            </span>
          </div>
        </motion.div>

        {/* Heading */}
        <motion.div variants={item} style={{ marginBottom: 24 }}>
          <div style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(48px, 8vw, 96px)", fontWeight: 800, lineHeight: 1.0, letterSpacing: "-0.03em", color: "var(--text)" }}>
            <div>Frontend</div>
            <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
              <span>Developer</span>
              <motion.div
                initial={{ rotate: -10, scale: 0.8 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.5, ease: "easeOut" as const }}
                style={{
                  display: "inline-flex",
                  background: "var(--accent)",
                  color: "#0a0a0a",
                  fontSize: "clamp(14px, 2vw, 20px)",
                  fontWeight: 700,
                  padding: "8px 20px",
                  borderRadius: 100,
                  letterSpacing: "-0.01em",
                  whiteSpace: "nowrap",
                  alignSelf: "center",
                }}
              >
                6+ Years
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Description */}
        <motion.p variants={item} style={{
          fontSize: "clamp(15px, 2vw, 18px)",
          lineHeight: 1.7,
          color: "var(--text-muted)",
          maxWidth: 520,
          marginBottom: 40,
          fontWeight: 300,
        }}>
          Building scalable, high-performance web and mobile applications using{" "}
          <span style={{ color: "var(--text)", fontWeight: 500 }}>React</span> and{" "}
          <span style={{ color: "var(--text)", fontWeight: 500 }}>React Native</span> — crafted with thoughtful design and clean architecture.
        </motion.p>

        {/* CTAs */}
        <motion.div variants={item} style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 72 }}>
          <a href="https://calendly.com/jansarikajal17091995/30min" target="_blank" rel="noopener noreferrer" className="btn-primary">
            Book a Call <ArrowRight size={16} />
          </a>
          <a href="https://drive.google.com/file/d/1xZQxEDTnqJJChMdZMRw21uoSCjCMPMAe/view" target="_blank" rel="noopener noreferrer" className="btn-outline">
            Download CV <Download size={14} />
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div variants={item} style={{ display: "flex", gap: "clamp(24px, 4vw, 60px)", borderTop: "1px solid var(--border)", paddingTop: 32 }}>
          {[
            { num: "6+", label: "Years Experience" },
            { num: "30+", label: "Projects Completed" },
            { num: "10+", label: "Technologies" },
          ].map((stat) => (
            <div key={stat.label}>
              <div style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 800, color: "var(--accent)", lineHeight: 1 }}>
                {stat.num}
              </div>
              <div style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 6, letterSpacing: "0.02em" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Tech marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        style={{ marginTop: 80, overflow: "hidden", position: "relative" }}
      >
        <div style={{
          position: "absolute", left: 0, top: 0, bottom: 0, width: 100,
          background: "linear-gradient(to right, var(--bg), transparent)",
          zIndex: 2, pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", right: 0, top: 0, bottom: 0, width: 100,
          background: "linear-gradient(to left, var(--bg), transparent)",
          zIndex: 2, pointerEvents: "none",
        }} />
        <div className="marquee-track" style={{ display: "flex", gap: 16, width: "max-content" }}>
          {[...techLogos, ...techLogos].map((t, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 10,
              padding: "10px 20px",
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 100,
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}>
              <span style={{ fontSize: 16 }}>{t.icon}</span>
              <span style={{ fontFamily: "Syne, sans-serif", fontSize: 13, fontWeight: 600, color: "var(--text-muted)" }}>
                {t.name}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
