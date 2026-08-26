"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { personalInfo } from "@/app/data/portfolio";
import styles from "./Hero.module.css";

const ROLES = personalInfo.roles;

// Deterministic particle positions to eliminate React SSR/Client hydration mismatches
const PARTICLES = Array.from({ length: 45 }, (_, i) => ({
  id: i,
  left: `${(i * 2.2 + 2) % 96}%`,
  delay: `${((i * 0.35) % 7).toFixed(2)}s`,
  duration: `${(6 + ((i * 0.45) % 6)).toFixed(2)}s`,
  size: `${(1.2 + ((i * 0.08) % 1.8)).toFixed(2)}px`,
}));

// Clean SVG Tech Float Badges instead of cluttered emojis
const FLOAT_ICONS = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22">
        <circle cx="12" cy="12" r="2" fill="currentColor"/>
        <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(0 12 12)"/>
        <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(60 12 12)"/>
        <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(120 12 12)"/>
      </svg>
    ),
    top: "16%",
    right: "18%",
    delay: "0s",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="3" />
      </svg>
    ),
    top: "72%",
    right: "14%",
    delay: "0.8s",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    top: "28%",
    right: "78%",
    delay: "1.8s",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    top: "80%",
    right: "72%",
    delay: "1.2s",
  },
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Typewriter
  useEffect(() => {
    const current = ROLES[roleIdx];
    const speed = deleting ? 35 : 75;

    if (!deleting && displayed === current) {
      timeoutRef.current = setTimeout(() => setDeleting(true), 2200);
      return;
    }
    if (deleting && displayed === "") {
      setDeleting(false);
      setRoleIdx((p) => (p + 1) % ROLES.length);
      return;
    }
    timeoutRef.current = setTimeout(() => {
      setDisplayed((p) =>
        deleting ? p.slice(0, -1) : current.slice(0, p.length + 1)
      );
    }, speed);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [displayed, deleting, roleIdx]);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section id="home" className={styles.hero}>
      {/* Particle background */}
      <div className={styles.particles} aria-hidden="true">
        {PARTICLES.map((p) => (
          <span
            key={p.id}
            className={styles.particle}
            style={{
              left: p.left,
              animationDelay: p.delay,
              animationDuration: p.duration,
              width: p.size,
              height: p.size,
            }}
          />
        ))}
      </div>

      {/* Ambient orbs */}
      <div className={`orb orb-pink ${styles.orbLeft}`} style={{ width: "500px", height: "500px" }} aria-hidden="true" />
      <div className={`orb orb-violet ${styles.orbRight}`} style={{ width: "400px", height: "400px" }} aria-hidden="true" />

      <div className={`container ${styles.content}`}>
        {/* LEFT — text */}
        <div className={`${styles.left} ${loaded ? styles.loaded : ""}`}>
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            Available for Engineering Roles &amp; Projects
          </div>

          <h1 className={styles.heading}>
            <span className={styles.gradLine}>Full-Stack</span>{" "}
            <span className={styles.whiteLine}>Developer</span>
          </h1>

          <div className={styles.typewriter}>
            <span className={styles.typeText}>{displayed}</span>
            <span className={styles.cursor} aria-hidden="true">|</span>
          </div>

          <p className={styles.tagline}>{personalInfo.tagline}</p>

          <div className={styles.cta}>
            <Link href="/projects" className="btn btn-primary" id="hero-view-work">
              View Work
            </Link>
            <a href={personalInfo.cvUrl} download className="btn btn-outline" id="hero-download-cv">
              Download CV
            </a>
            <Link href="/contact" className="btn btn-ghost" id="hero-contact">
              Contact
            </Link>
          </div>

          <div className={styles.socials}>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="GitHub">
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a href={`mailto:${personalInfo.email}`} className={styles.socialLink} aria-label="Email">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
          </div>

          <div className={styles.scrollHint} aria-hidden="true">
            <span className={styles.scrollLine} />
            <span className={styles.scrollText}>Scroll down</span>
          </div>
        </div>

        {/* RIGHT — avatar */}
        <div className={`${styles.right} ${loaded ? styles.loaded : ""}`}>
          <div className={styles.avatarWrapper}>
            <div className={styles.ring} aria-hidden="true" />
            <div className={styles.ring2} aria-hidden="true" />

            <div className={styles.avatar}>
              <div className={styles.avatarInner}>
                {personalInfo.avatar ? (
                  <Image
                    src={personalInfo.avatar}
                    alt="Mukem Maxcel Mbawei"
                    fill
                    sizes="(max-width: 1024px) 220px, 300px"
                    style={{ objectFit: "cover" }}
                    priority
                  />
                ) : (
                  <>
                    <span className={styles.avatarInitials}>MM</span>
                    <span className={styles.avatarSub}>Full-Stack Dev</span>
                  </>
                )}
              </div>
            </div>

            {/* Floating tech badges */}
            {FLOAT_ICONS.map((fi, i) => (
              <div
                key={i}
                className={styles.floatIcon}
                style={{ top: fi.top, right: fi.right, animationDelay: fi.delay }}
                aria-hidden="true"
              >
                {fi.icon}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
