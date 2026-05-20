"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    slug: "yoga-wellness-app-react-native-streaming-subscriptions",
    category: "App Development",
    title: "Yoga & Wellness App",
    subtitle: "React Native | Streaming & Subscriptions",
    description: "A comprehensive yoga and wellness application with video streaming, subscription management, and personalized workout plans built with React Native.",
    tech: ["React Native", "Expo", "Redux", "REST API", "In-App Purchase"],
    color: "#1a2a1a",
    accent: "#7dcf7d",
    emoji: "🧘",
    year: "2024",
  },
  {
    slug: "social-networking-app-react-native-maps-real-time",
    category: "App Development",
    title: "Social Networking App",
    subtitle: "React Native | Maps & Real-time",
    description: "A feature-rich social networking app with real-time messaging, location-based discovery, and interactive maps for community building.",
    tech: ["React Native", "Socket.io", "Google Maps", "Firebase", "Redux Toolkit"],
    color: "#1a1a2a",
    accent: "#7d7dcf",
    emoji: "🗺️",
    year: "2024",
  },
  {
    slug: "saas-learning-platform-react-payment-dashboard-system",
    category: "Web Development",
    title: "SaaS Learning Platform",
    subtitle: "React | Payment & Dashboard System",
    description: "A full-featured SaaS platform for online education with payment integration, instructor dashboards, student analytics, and course management.",
    tech: ["React", "TypeScript", "Stripe", "Chart.js", "REST API"],
    color: "#2a1a1a",
    accent: "#cf7d7d",
    emoji: "📚",
    year: "2023",
  },
];

export default function CaseStudyList() {
  return (
    <section style={{ minHeight: "100vh", padding: "140px 24px 100px", maxWidth: 1200, margin: "0 auto" }}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" as const }}
        style={{ marginBottom: 72 }}
      >
        <div className="section-label" style={{ marginBottom: 16 }}>Case Study</div>
        <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.03em" }}>
          Building High-Performance<br />
          <span style={{ color: "var(--accent)" }}>Applications</span>
        </h1>
      </motion.div>

      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {projects.map((p, i) => (
          <motion.div
            key={p.slug}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.12, ease: "easeOut" as const }}
          >
            <Link href={`/case-study/${p.slug}`} style={{ textDecoration: "none", display: "block" }}>
              <motion.div
                whileHover={{ scale: 1.01, borderColor: "rgba(200,245,71,0.25)" }}
                style={{
                  display: "grid",
                  gridTemplateColumns: "280px 1fr auto",
                  gap: 40,
                  alignItems: "center",
                  padding: 32,
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: 20,
                  cursor: "pointer",
                  transition: "border-color 0.3s",
                }}
                className="cs-row"
              >
                {/* Thumbnail */}
                <div style={{
                  height: 160,
                  background: p.color,
                  borderRadius: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  overflow: "hidden",
                }}>
                  <div style={{
                    position: "absolute", inset: 0,
                    background: `radial-gradient(circle at center, ${p.accent}25, transparent 70%)`,
                  }} />
                  <span style={{ fontSize: 48, position: "relative", zIndex: 1 }}>{p.emoji}</span>
                </div>

                {/* Info */}
                <div>
                  <div style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: p.accent, fontFamily: "Syne, sans-serif", marginBottom: 8 }}>
                    {p.category} · {p.year}
                  </div>
                  <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 24, fontWeight: 700, color: "var(--text)", marginBottom: 8 }}>{p.title}</h3>
                  <p style={{ fontSize: 14, color: "var(--text-muted)", lineHeight: 1.65, marginBottom: 20, fontWeight: 300, maxWidth: 480 }}>{p.description}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {p.tech.map(t => (
                      <span key={t} style={{ fontSize: 11, padding: "4px 12px", background: "rgba(255,255,255,0.04)", border: "1px solid var(--border)", borderRadius: 100, color: "var(--text-muted)" }}>{t}</span>
                    ))}
                  </div>
                </div>

                {/* Arrow */}
                <div style={{ width: 48, height: 48, background: "var(--bg)", border: "1px solid var(--border)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <ArrowUpRight size={18} color="var(--text-muted)" />
                </div>
              </motion.div>
            </Link>
          </motion.div>
        ))}
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .cs-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
