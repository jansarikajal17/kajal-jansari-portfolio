"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    slug: "yoga-wellness-app-react-native-streaming-subscriptions",
    category: "App Development",
    title: "Yoga & Wellness App",
    tech: ["React Native", "Streaming", "Subscriptions"],
    color: "#2a3a2a",
    accent: "#7dcf7d",
    emoji: "🧘",
  },
  {
    slug: "social-networking-app-react-native-maps-real-time",
    category: "App Development",
    title: "Social Networking App",
    tech: ["React Native", "Maps", "Real-time"],
    color: "#2a2a3a",
    accent: "#7d7dcf",
    emoji: "🗺️",
  },
  {
    slug: "saas-learning-platform-react-payment-dashboard-system",
    category: "Web Development",
    title: "SaaS Learning Platform",
    tech: ["React", "Payment", "Dashboard"],
    color: "#3a2a2a",
    accent: "#cf7d7d",
    emoji: "📚",
  },
];

function ProjectCard({ p, i }: { p: typeof projects[0]; i: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: i * 0.12, ease: "easeOut" as const }}
    >
      <Link href={`/case-study/${p.slug}`} style={{ textDecoration: "none", display: "block" }}>
        <motion.div
          whileHover={{ y: -8, scale: 1.01 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: 24,
            overflow: "hidden",
            cursor: "pointer",
          }}
        >
          {/* Thumbnail */}
          <div style={{
            height: 220,
            background: p.color,
            display: "flex", alignItems: "center", justifyContent: "center",
            position: "relative",
            overflow: "hidden",
          }}>
            <div style={{
              position: "absolute", top: "50%", left: "50%",
              transform: "translate(-50%,-50%)",
              width: 200, height: 200,
              background: `radial-gradient(circle, ${p.accent}30, transparent 70%)`,
              borderRadius: "50%",
            }} />
            <span style={{ fontSize: 64, position: "relative", zIndex: 1 }}>{p.emoji}</span>
            
            {/* Arrow */}
            <div style={{
              position: "absolute", top: 16, right: 16,
              width: 36, height: 36,
              background: "rgba(255,255,255,0.1)",
              borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <ArrowUpRight size={16} color="white" />
            </div>
          </div>

          {/* Content */}
          <div style={{ padding: 24 }}>
            <div style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: p.accent, fontFamily: "Syne, sans-serif", marginBottom: 8 }}>
              {p.category}
            </div>
            <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 20, fontWeight: 700, color: "var(--text)", marginBottom: 16 }}>
              {p.title}
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {p.tech.map((t) => (
                <span key={t} style={{
                  fontSize: 11, padding: "4px 12px",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid var(--border)",
                  borderRadius: 100,
                  color: "var(--text-muted)",
                  letterSpacing: "0.03em",
                }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}

export default function CaseStudyPreview() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section style={{ padding: "100px 24px", maxWidth: 1200, margin: "0 auto" }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: "easeOut" as const }}
        style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 60, flexWrap: "wrap", gap: 24 }}
      >
        <div>
          <div className="section-label" style={{ marginBottom: 16 }}>Case Study</div>
          <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.02em" }}>
            Building High-Performance<br />
            <span style={{ color: "var(--accent)" }}>Applications</span>
          </h2>
        </div>
        <Link href="/case-study" className="btn-outline">
          View All Projects <ArrowUpRight size={14} />
        </Link>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24 }}>
        {projects.map((p, i) => <ProjectCard key={p.slug} p={p} i={i} />)}
      </div>
    </section>
  );
}
