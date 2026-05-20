"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Expertise", href: "/#expertise" },
  { label: "Case Study", href: "/case-study" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "fixed",
          top: 20,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 100,
          width: "calc(100% - 48px)",
          maxWidth: 900,
          background: scrolled ? "rgba(10,10,10,0.85)" : "rgba(10,10,10,0.5)",
          backdropFilter: "blur(20px)",
          border: "1px solid",
          borderColor: scrolled ? "rgba(200,245,71,0.15)" : "rgba(255,255,255,0.06)",
          borderRadius: 100,
          padding: "12px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transition: "all 0.4s ease",
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
          <div style={{
            width: 32, height: 32,
            background: "var(--accent)",
            borderRadius: "50%",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <span style={{ fontSize: 14, fontWeight: 800, fontFamily: "Syne, sans-serif", color: "#0a0a0a" }}>K</span>
          </div>
          <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 15, color: "var(--text)", letterSpacing: "-0.02em" }}>
            Kajal Jansari
          </span>
        </Link>

        {/* Desktop Links */}
        <div style={{ display: "flex", alignItems: "center", gap: 32 }} className="hidden md:flex">
          {navLinks.map((link) => (
            <Link key={link.label} href={link.href} style={{
              fontFamily: "DM Sans, sans-serif",
              fontSize: 14,
              fontWeight: 400,
              color: "var(--text-muted)",
              textDecoration: "none",
              transition: "color 0.2s",
              letterSpacing: "0.01em",
            }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--text)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <a href="https://calendly.com/jansarikajal17091995/30min" target="_blank" rel="noopener noreferrer"
            className="btn-primary hidden md:inline-flex" style={{ padding: "10px 20px", fontSize: 11 }}>
            Book a Call
          </a>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden"
            style={{ background: "none", border: "none", color: "var(--text)", cursor: "pointer", padding: 4 }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              position: "fixed",
              top: 90,
              left: 24,
              right: 24,
              zIndex: 99,
              background: "rgba(14,14,14,0.97)",
              backdropFilter: "blur(20px)",
              border: "1px solid var(--border)",
              borderRadius: 20,
              padding: 24,
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            {navLinks.map((link) => (
              <Link key={link.label} href={link.href}
                onClick={() => setMobileOpen(false)}
                style={{ fontFamily: "Syne, sans-serif", fontSize: 20, fontWeight: 600, color: "var(--text)", textDecoration: "none" }}>
                {link.label}
              </Link>
            ))}
            <a href="https://calendly.com/jansarikajal17091995/30min" target="_blank" rel="noopener noreferrer"
              className="btn-primary" style={{ marginTop: 8, justifyContent: "center" }}>
              Book a Call
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
