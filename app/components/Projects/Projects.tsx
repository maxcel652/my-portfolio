"use client";

import { useState } from "react";
import Image from "next/image";
import { githubProjects, realProjects } from "@/app/data/portfolio";
import { useIntersectionObserver } from "@/app/hooks/useIntersectionObserver";
import styles from "./Projects.module.css";

type Tab = "github" | "real";

// ── Icons ──────────────────────────────────────────────────────────────
const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
  </svg>
);
const LiveIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/>
    <line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
);

export default function Projects() {
  const [tab, setTab] = useState<Tab>("github");
  const { ref, isVisible } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.1 });

  return (
    <section id="projects" className={`section-wrapper ${styles.section}`}>
      <div className={`orb orb-pink   ${styles.orbLeft}`}  style={{ width: "350px", height: "350px" }} aria-hidden="true" />
      <div className={`orb orb-violet ${styles.orbRight}`} style={{ width: "300px", height: "300px" }} aria-hidden="true" />

      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? "visible" : ""}`}>
          <h2 className="section-title">Featured <span>Projects</span></h2>
          <span className="section-divider" />
          <p className="section-subtitle">A showcase of my recent work and creative solutions</p>
        </div>

        {/* Tabs */}
        <div className={styles.tabs} role="tablist">
          <button
            role="tab"
            aria-selected={tab === "github"}
            className={`${styles.tab} ${tab === "github" ? styles.tabActive : ""}`}
            onClick={() => setTab("github")}
            id="tab-github"
          >
            <GithubIcon /> GitHub Repositories
          </button>
          <button
            role="tab"
            aria-selected={tab === "real"}
            className={`${styles.tab} ${tab === "real" ? styles.tabActive : ""}`}
            onClick={() => setTab("real")}
            id="tab-real"
          >
            <LiveIcon /> Real-World Projects
          </button>
        </div>

        {/* GitHub repos */}
        {tab === "github" && (
          <div className={styles.grid} role="tabpanel">
            {githubProjects.map((p, i) => (
              <div
                key={i}
                className={`glass-card ${styles.card} reveal ${isVisible ? "visible" : ""}`}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                {/* Gradient header */}
                <div className={styles.cardGradient} style={{ background: p.gradient }} />

                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle}>{p.title}</h3>
                  <p className={styles.cardDesc}>{p.description}</p>

                  <div className={styles.cardTags}>
                    {p.tags.map((t, j) => <span key={j} className={styles.tag}>{t}</span>)}
                  </div>

                  <div className={styles.cardActions}>
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" aria-label={`GitHub for ${p.title}`}>
                      <GithubIcon /> Code
                    </a>
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary" aria-label={`Live demo for ${p.title}`}>
                        <LiveIcon /> Live
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Real-world projects */}
        {tab === "real" && (
          <div className={styles.grid} role="tabpanel">
            {realProjects.map((p, i) => (
              <div
                key={i}
                className={`glass-card ${styles.card} reveal ${isVisible ? "visible" : ""}`}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                {/* Gradient header with mock screen or image */}
                <div className={styles.cardGradient} style={p.image ? {} : { background: p.gradient }}>
                  {p.image ? (
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      style={{ objectFit: "cover", opacity: 0.9 }}
                    />
                  ) : (
                    <div className={styles.mockScreen}>
                      <div className={styles.mockBar}>
                        <span /><span /><span />
                      </div>
                      <div className={styles.mockContent}>
                        <div className={styles.mockLine} style={{ width: "80%" }} />
                        <div className={styles.mockLine} style={{ width: "60%" }} />
                        <div className={styles.mockLine} style={{ width: "70%" }} />
                      </div>
                    </div>
                  )}
                </div>

                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle}>{p.title}</h3>
                  <p className={styles.cardDesc}>{p.description}</p>

                  <div className={styles.cardTags}>
                    {p.tags.map((t, j) => <span key={j} className={styles.tag}>{t}</span>)}
                  </div>

                  <div className={styles.cardActions}>
                    {p.github && p.github !== "#" && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" aria-label={`GitHub for ${p.title}`}>
                        <GithubIcon /> Code
                      </a>
                    )}
                    <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary" aria-label={`Live demo for ${p.title}`}>
                      <LiveIcon /> Live
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
