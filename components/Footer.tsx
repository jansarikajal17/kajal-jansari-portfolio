"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ExternalLink, Mail, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--border)", background: "var(--bg-2)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 24px 40px" }}>
        
        {/* Big CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{
            textAlign: "center",
            padding: "60px 24px",
            background: "var(--surface)",
            borderRadius: 24,
            border: "1px solid var(--border)",
            marginBottom: 60,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div style={{
            position: "absolute", top: "50%", left: "50%",
            transform: "translate(-50%,-50%)",
            width: 600, height: 300,
            background: "radial-gradient(ellipse, rgba(200,245,71,0.05) 0%, transparent 70%)",
            pointerEvents: "none",
          }} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <div className="section-label" style={{ marginBottom: 20 }}>Available for Work</div>
            <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(24px, 4vw, 44px)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.02em", marginBottom: 32 }}>
              Let&apos;s build modern and engaging<br />
              <span style={{ color: "var(--accent)" }}>web and mobile apps together</span>
            </h2>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <a href="mailto:jansarikajal17091995@gmail.com" className="btn-primary">
                Get in Touch <Mail size={14} />
              </a>
              <a href="https://drive.google.com/file/d/1xZQxEDTnqJJChMdZMRw21uoSCjCMPMAe/view" target="_blank" rel="noopener noreferrer" className="btn-outline">
                Download CV <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 28, height: 28, background: "var(--accent)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 12, fontWeight: 800, fontFamily: "Syne, sans-serif", color: "#0a0a0a" }}>K</span>
            </div>
            <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 14, color: "var(--text)" }}>Kajal Jansari</span>
          </div>

          <div style={{ display: "flex", gap: 24 }}>
            {[
              { label: "Home", href: "/" },
              { label: "Expertise", href: "/#expertise" },
              { label: "Case Study", href: "/case-study" },
              { label: "Contact", href: "/contact" },
            ].map(link => (
              <Link key={link.label} href={link.href} style={{ fontSize: 13, color: "var(--text-muted)", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--text)")}
                onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            <a href="https://www.linkedin.com/in/jansari-kajal-915532152/" target="_blank" rel="noopener noreferrer"
              style={{ width: 36, height: 36, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)", transition: "all 0.2s", textDecoration: "none" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(200,245,71,0.4)"; (e.currentTarget as HTMLElement).style.color = "var(--accent)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
            >
              <ExternalLink size={15} />
            </a>
            <a href="mailto:jansarikajal17091995@gmail.com"
              style={{ width: 36, height: 36, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)", transition: "all 0.2s", textDecoration: "none" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(200,245,71,0.4)"; (e.currentTarget as HTMLElement).style.color = "var(--accent)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
            >
              <Mail size={15} />
            </a>
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: 40, fontSize: 12, color: "var(--text-dim)", letterSpacing: "0.03em" }}>
          © {new Date().getFullYear()} Kajal Jansari. Built with Next.js + Framer Motion.
        </div>
      </div>
    </footer>
  );
}
