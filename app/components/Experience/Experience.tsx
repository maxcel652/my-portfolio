"use client";

import { experience } from "@/app/data/portfolio";
import { useIntersectionObserver } from "@/app/hooks/useIntersectionObserver";
import styles from "./Experience.module.css";

export default function Experience() {
  const { ref, isVisible } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.1 });

  return (
    <section id="experience" className={`section-wrapper ${styles.section}`}>
      <div className={`orb orb-violet ${styles.orbRight}`} style={{ width: "400px", height: "400px" }} aria-hidden="true" />

      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? "visible" : ""}`}>
          <h2 className="section-title">Work <span>Experience</span></h2>
          <span className="section-divider" />
          <p className="section-subtitle">My professional journey so far</p>
        </div>

        <div className={styles.timeline} role="list">
          {experience.map((job, i) => (
            <TimelineItem key={i} job={job} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TimelineItem({
  job,
  index,
}: {
  job: (typeof experience)[0];
  index: number;
}) {
  const { ref, isVisible } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.2 });

  return (
    <div
      ref={ref}
      role="listitem"
      className={`${styles.item} ${index % 2 === 0 ? styles.left : styles.right} reveal ${isVisible ? "visible" : ""}`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      {/* Timeline dot */}
      <div className={styles.dot} aria-hidden="true">
        <div className={styles.dotInner} />
      </div>

      {/* Card */}
      <div className={`glass-card ${styles.card}`}>
        <div className={styles.cardHeader}>
          <div>
            <h3 className={styles.role}>{job.role}</h3>
            <div className={styles.company}>
              <span className={styles.companyName}>{job.company}</span>
              <span className={styles.separator}>·</span>
              <span className={styles.location}>{job.location}</span>
            </div>
          </div>
          <div className={styles.meta}>
            <span className={styles.period}>{job.period}</span>
            {job.current && <span className={styles.currentBadge}>Current</span>}
          </div>
        </div>

        <p className={styles.description}>{job.description}</p>

        <div className={styles.tags} aria-label="Technologies used">
          {job.technologies.map((tech, j) => (
            <span key={j} className={styles.tag}>{tech}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
