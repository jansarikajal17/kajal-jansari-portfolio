"use client";
import { motion } from "framer-motion";
import { useParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const projects: Record<string, {
  category: string; title: string; subtitle: string;
  description: string; tech: string[]; emoji: string;
  color: string; accent: string;
  overview: string; challenges: string; outcome: string;
}> = {
  "yoga-wellness-app-react-native-streaming-subscriptions": {
    category: "App Development", title: "Yoga & Wellness App",
    subtitle: "React Native | Streaming & Subscriptions",
    emoji: "🧘", color: "#1a2a1a", accent: "#7dcf7d",
    description: "A comprehensive yoga and wellness application.",
    tech: ["React Native", "Expo", "Redux", "REST API", "In-App Purchase", "Video Streaming"],
    overview: "Designed and built a full-featured yoga & wellness app for iOS and Android, featuring on-demand video streaming, subscription management via RevenueCat, and personalized workout recommendations. The app serves thousands of users with smooth, performant video playback and a clean, motivating UI.",
    challenges: "The primary challenge was implementing high-quality video streaming on both iOS and Android with minimal buffering. We also needed to handle complex subscription flows and content gating. Offline support was added for downloaded lessons.",
    outcome: "Delivered within 4 months with 4.8-star App Store rating. Subscription conversion rate exceeded client targets by 30%. App performance benchmarks consistently scored above 95 on Lighthouse mobile.",
  },
  "social-networking-app-react-native-maps-real-time": {
    category: "App Development", title: "Social Networking App",
    subtitle: "React Native | Maps & Real-time",
    emoji: "🗺️", color: "#1a1a2a", accent: "#7d7dcf",
    description: "A feature-rich social networking application with real-time features.",
    tech: ["React Native", "Socket.io", "Google Maps SDK", "Firebase", "Redux Toolkit", "TypeScript"],
    overview: "Built a location-based social networking app that connects people through shared interests and proximity. Features include real-time chat, event creation, interactive maps for discovering nearby events, and a dynamic feed.",
    challenges: "Managing real-time WebSocket connections alongside map rendering required careful performance optimization. Battery and data usage were key concerns — we implemented smart polling and aggressive caching strategies to minimize resource consumption.",
    outcome: "Launched on both platforms simultaneously. Real-time messaging latency under 150ms. Map interactions smooth at 60fps on mid-range devices. User retention at 45% Day-30.",
  },
  "saas-learning-platform-react-payment-dashboard-system": {
    category: "Web Development", title: "SaaS Learning Platform",
    subtitle: "React | Payment & Dashboard System",
    emoji: "📚", color: "#2a1a1a", accent: "#cf7d7d",
    description: "A full-featured SaaS platform for online education.",
    tech: ["React", "TypeScript", "Stripe", "Chart.js", "Redux", "Node.js", "REST API"],
    overview: "Developed a comprehensive SaaS learning management system for an EdTech startup. Includes instructor and student dashboards, Stripe-powered payments, course builder, video uploads, and detailed analytics.",
    challenges: "Building a flexible course builder that supports various content types (video, quiz, PDF) while keeping the UX intuitive was the core challenge. Role-based access control across 3 user types (student, instructor, admin) required a robust permission layer.",
    outcome: "Platform launched with 200+ courses at go-live. Payment processing handled $50k+ in first quarter. Admin dashboard load time under 1.2s with 10k+ data points.",
  },
};

export default function CaseStudyDetail() {
  const { slug } = useParams<{ slug: string }>();
  const p = projects[slug];

  if (!p) return (
    <main>
      <Navbar />
      <div style={{ padding: "200px 24px", textAlign: "center" }}>
        <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 32 }}>Project not found</h2>
        <Link href="/case-study" className="btn-primary" style={{ marginTop: 24, display: "inline-flex" }}>Back to Case Studies</Link>
      </div>
      <Footer />
    </main>
  );

  return (
    <main>
      <Navbar />
      <section style={{ padding: "140px 24px 100px", maxWidth: 900, margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
          
          <Link href="/case-study" style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "var(--text-muted)", textDecoration: "none", fontSize: 13, marginBottom: 40, transition: "color 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--text)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}
          >
            <ArrowLeft size={14} /> Back to Case Studies
          </Link>

          {/* Hero block */}
          <div style={{ height: 300, background: p.color, borderRadius: 24, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 48, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at center, ${p.accent}25, transparent 70%)` }} />
            <span style={{ fontSize: 96, position: "relative", zIndex: 1 }}>{p.emoji}</span>
          </div>

          <div style={{ marginBottom: 8, fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", color: p.accent, fontFamily: "Syne, sans-serif" }}>{p.category}</div>
          <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.02em", marginBottom: 16 }}>{p.title}</h1>
          <p style={{ fontSize: 16, color: "var(--text-muted)", marginBottom: 40, fontWeight: 300 }}>{p.subtitle}</p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 60 }}>
            {p.tech.map(t => (
              <span key={t} style={{ fontSize: 12, padding: "6px 16px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 100, color: "var(--text-muted)" }}>{t}</span>
            ))}
          </div>

          {[
            { title: "Overview", content: p.overview },
            { title: "Challenges", content: p.challenges },
            { title: "Outcome", content: p.outcome },
          ].map((section, i) => (
            <motion.div key={section.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.1, duration: 0.6 }} style={{ marginBottom: 40 }}>
              <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 20, fontWeight: 700, marginBottom: 12, color: "var(--accent)" }}>{section.title}</h3>
              <p style={{ fontSize: 15, lineHeight: 1.8, color: "var(--text-muted)", fontWeight: 300 }}>{section.content}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>
      <Footer />
    </main>
  );
}
