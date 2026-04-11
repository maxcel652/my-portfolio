"use client";

import React from "react";
import { skills } from "@/app/data/portfolio";
import { useIntersectionObserver } from "@/app/hooks/useIntersectionObserver";
import styles from "./Skills.module.css";

const icons: Record<string, React.JSX.Element> = {
  code: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="28" height="28">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  design: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="28" height="28">
      <circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/>
      <circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/>
      <circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>
      <circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/>
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>
    </svg>
  ),
  tools: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="28" height="28">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
    </svg>
  ),
};

export default function Skills() {
  const { ref, isVisible } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.1 });

  return (
    <section id="skills" className={`section-wrapper ${styles.section}`}>
      <div className={`orb orb-pink   ${styles.orbLeft}`}  style={{ width: "350px", height: "350px" }} aria-hidden="true" />
      <div className={`orb orb-violet ${styles.orbRight}`} style={{ width: "300px", height: "300px" }} aria-hidden="true" />

      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? "visible" : ""}`}>
          <h2 className="section-title">Skills &amp; <span>Expertise</span></h2>
          <span className="section-divider" />
          <p className="section-subtitle">Technologies and tools I use to bring ideas to life</p>
        </div>

        <div className={styles.cardGrid}>
          {skills.map((skill, i) => (
            <SkillCard key={i} skill={skill} index={i} parentVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillCard({
  skill,
  index,
  parentVisible,
}: {
  skill: (typeof skills)[0];
  index: number;
  parentVisible: boolean;
}) {
  const { ref, isVisible } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.2 });

  return (
    <div
      ref={ref}
      className={`glass-card ${styles.card} reveal ${isVisible ? "visible" : ""}`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className={styles.iconWrap}>{icons[skill.icon]}</div>
      <h3 className={styles.category}>{skill.category}</h3>
      <p className={styles.description}>{skill.description}</p>
      <ul className={styles.list} aria-label={`${skill.category} skills`}>
        {skill.items.map((item, j) => (
          <li key={j} className={styles.listItem} style={{ animationDelay: `${j * 80}ms` }}>
            <span className={styles.dot} aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
