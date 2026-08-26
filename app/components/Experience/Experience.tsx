"use client";

import { useState } from "react";
import { experience } from "@/app/data/portfolio";
import { useIntersectionObserver } from "@/app/hooks/useIntersectionObserver";
import styles from "./Experience.module.css";

const categories = ["All", "Leadership & Founder", "Full-Stack & Web", "Supervision & Internships"];

export default function Experience() {
  const { ref, isVisible } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.1 });
  const [activeTab, setActiveTab] = useState("All");

  const filteredExperience = experience.filter((job) => {
    if (activeTab === "All") return true;
    if (activeTab === "Leadership & Founder")
      return (
        job.role.includes("Co-Founder") ||
        job.role.includes("Lead") ||
        job.role.includes("Supervisor")
      );
    if (activeTab === "Full-Stack & Web")
      return (
        job.category.includes("Web") ||
        job.category.includes("Full-Stack") ||
        job.category.includes("Frontend")
      );
    if (activeTab === "Supervision & Internships")
      return (
        job.category.includes("Supervision") ||
        job.category.includes("Internship") ||
        job.category.includes("Volunteer") ||
        job.category.includes("Bootcamp")
      );
    return true;
  });

  return (
    <section id="experience" className={`section-wrapper ${styles.section}`}>
      <div className={`orb orb-violet ${styles.orbRight}`} style={{ width: "400px", height: "400px" }} aria-hidden="true" />

      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? "visible" : ""}`}>
          <h2 className="section-title">Work &amp; <span>Leadership Experience</span></h2>
          <span className="section-divider" />
          <p className="section-subtitle">
            3+ years architecting apps, leading teams, supervising interns, and driving open collaboration
          </p>

          {/* Filter tabs */}
          <div className={styles.filterTabs}>
            {categories.map((cat) => (
              <button
                key={cat}
                className={`${styles.tabBtn} ${activeTab === cat ? styles.activeTab : ""}`}
                onClick={() => setActiveTab(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.timeline} role="list">
          {filteredExperience.map((job, i) => (
            <TimelineItem key={`${job.company}-${i}`} job={job} index={i} />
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
  const { ref, isVisible } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.15 });

  return (
    <div
      ref={ref}
      role="listitem"
      className={`${styles.item} ${index % 2 === 0 ? styles.left : styles.right} reveal ${isVisible ? "visible" : ""}`}
      style={{ transitionDelay: `${index * 80}ms` }}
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
