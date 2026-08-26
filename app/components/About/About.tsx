"use client";

import Image from "next/image";
import { personalInfo } from "@/app/data/portfolio";
import { useIntersectionObserver } from "@/app/hooks/useIntersectionObserver";
import styles from "./About.module.css";

export default function About() {
  const { ref: leftRef, isVisible: leftVis } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.2 });
  const { ref: rightRef, isVisible: rightVis } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section id="about" className={`section-wrapper ${styles.section}`}>
      <div className={`orb orb-pink ${styles.orbLeft}`} style={{ width: "400px", height: "400px" }} aria-hidden="true" />
      <div className={`orb orb-violet ${styles.orbRight}`} style={{ width: "300px", height: "300px" }} aria-hidden="true" />

      <div className="container">
        <h2 className="section-title">About <span>Me</span></h2>
        <span className="section-divider" />

        <div className={styles.grid}>
          {/* Left — visual card with telnet2.jpg image */}
          <div
            ref={leftRef}
            className={`reveal-left ${leftVis ? "visible" : ""} ${styles.imageCol}`}
          >
            <div className={styles.avatarCard}>
              <div className={styles.bigAvatar}>
                <Image
                  src="/telnet/telnet2.jpg"
                  alt="Mukem Maxcel Mbawei leading engineering review"
                  fill
                  sizes="(max-width: 900px) 240px, 300px"
                  style={{ objectFit: "cover" }}
                  priority
                />
              </div>

              {/* Floating badge cards */}
              <div className={styles.badge1}>
                <span className={styles.badgeIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                    <polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                </span>
                <div>
                  <div className={styles.badgeLabel}>Experience</div>
                  <div className={styles.badgeValue}>3+ Years</div>
                </div>
              </div>

              <div className={styles.badge2}>
                <span className={styles.badgeIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                    <circle cx="12" cy="8" r="7" />
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                  </svg>
                </span>
                <div>
                  <div className={styles.badgeLabel}>Positions</div>
                  <div className={styles.badgeValue}>9+ Roles</div>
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
              Full-Stack Mobile &amp; Web Developer
            </h3>

            {personalInfo.bio.map((para, i) => (
              <p key={i} className={styles.bio}>{para}</p>
            ))}

            {/* Highlights */}
            <ul className={styles.highlights} aria-label="Core competencies">
              {[
                "Full-Stack Architecture",
                "React Native & Web",
                "Engineering Leadership",
                "Computer Engineering B.Eng.",
              ].map((label, i) => (
                <li key={i} className={styles.highlight}>
                  <span className={styles.highlightDot} aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>

            {/* Info pills */}
            <div className={styles.infoPills}>
              <div className={styles.pill}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span>{personalInfo.location}</span>
              </div>
              <div className={styles.pill}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>{personalInfo.email}</span>
              </div>
              <div className={styles.pill}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.62 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <span>{personalInfo.phone}</span>
              </div>
            </div>

            <div className={styles.actions}>
              <a href="#contact" className="btn btn-primary" id="about-hire-me">
                Get In Touch
              </a>
              <a
                href={personalInfo.cvUrl}
                download
                className="btn btn-outline"
                id="about-download-cv"
              >
                Download CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
