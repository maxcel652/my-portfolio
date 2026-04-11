"use client";

import { personalInfo } from "@/app/data/portfolio";
import { useIntersectionObserver } from "@/app/hooks/useIntersectionObserver";
import styles from "./About.module.css";

const highlights = [
  { label: "Clean Code",       icon: "✦" },
  { label: "Pixel-Perfect UI", icon: "✦" },
  { label: "Performance First",icon: "✦" },
  { label: "Accessibility",    icon: "✦" },
];

export default function About() {
  const { ref: leftRef,  isVisible: leftVis  } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.2 });
  const { ref: rightRef, isVisible: rightVis } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section id="about" className={`section-wrapper ${styles.section}`}>
      <div className={`orb orb-pink ${styles.orbLeft}`}   style={{ width: "400px", height: "400px" }} aria-hidden="true" />
      <div className={`orb orb-violet ${styles.orbRight}`} style={{ width: "300px", height: "300px" }} aria-hidden="true" />

      <div className="container">
        <h2 className="section-title">About <span>Me</span></h2>
        <span className="section-divider" />

        <div className={styles.grid}>
          {/* Left — visual card */}
          <div
            ref={leftRef}
            className={`reveal-left ${leftVis ? "visible" : ""} ${styles.imageCol}`}
          >
            <div className={styles.avatarCard}>
              <div className={styles.bigAvatar}>
                <span className={styles.bigInitials}>YN</span>
              </div>

              {/* Floating badge cards */}
              <div className={styles.badge1}>
                <span className={styles.badgeIcon}>⚡</span>
                <div>
                  <div className={styles.badgeLabel}>Experience</div>
                  <div className={styles.badgeValue}>3+ Years</div>
                </div>
              </div>

              <div className={styles.badge2}>
                <span className={styles.badgeIcon}>🏆</span>
                <div>
                  <div className={styles.badgeLabel}>Projects</div>
                  <div className={styles.badgeValue}>20+ Done</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right — text */}
          <div
            ref={rightRef}
            className={`reveal-right ${rightVis ? "visible" : ""} ${styles.textCol}`}
          >
            <h3 className={styles.roleTitle}>
              Frontend Developer &amp; UI/UX Enthusiast
            </h3>

            {personalInfo.bio.map((para, i) => (
              <p key={i} className={styles.bio}>{para}</p>
            ))}

            {/* Highlights */}
            <ul className={styles.highlights} aria-label="Core principles">
              {highlights.map((h, i) => (
                <li key={i} className={styles.highlight}>
                  <span className={styles.highlightIcon}>{h.icon}</span>
                  {h.label}
                </li>
              ))}
            </ul>

            {/* Info pills */}
            <div className={styles.infoPills}>
              <div className={styles.pill}>
                <span className={styles.pillIcon}>📍</span>
                <span>{personalInfo.location}</span>
              </div>
              <div className={styles.pill}>
                <span className={styles.pillIcon}>✉️</span>
                <span>{personalInfo.email}</span>
              </div>
            </div>

            <div className={styles.actions}>
              <a href="#contact" className="btn btn-primary" id="about-hire-me">
                Hire Me
              </a>
              <a
                href={personalInfo.cvUrl}
                download
                className="btn btn-outline"
                id="about-download-cv"
              >
                ⬇ Download CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
