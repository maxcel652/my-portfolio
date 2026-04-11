"use client";

import { useRef } from "react";
import { clients, stats } from "@/app/data/portfolio";
import { useIntersectionObserver, useCountUp } from "@/app/hooks/useIntersectionObserver";
import styles from "./Clients.module.css";

function StatItem({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { ref, isVisible } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.5 });
  const count = useCountUp(value, isVisible, 1800);
  return (
    <div ref={ref} className={styles.statItem}>
      <span className={styles.statValue}>
        {count}{suffix}
      </span>
      <span className={styles.statLabel}>{label}</span>
    </div>
  );
}

export default function Clients() {
  const { ref, isVisible } = useIntersectionObserver<HTMLDivElement>();
  return (
    <section className={`section-wrapper ${styles.section}`} id="clients">
      <div className={`orb orb-violet ${styles.orb}`} style={{ width: "350px", height: "350px" }} aria-hidden="true" />
      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? "visible" : ""}`}>
          <h2 className="section-title">
            Trusted by <span>Leading Companies</span>
          </h2>
          <span className="section-divider" />
          <p className="section-subtitle">
            I&apos;ve had the privilege to work with amazing companies and clients,<br />
            delivering solutions that drive real business impact.
          </p>
        </div>

        {/* Client logos grid */}
        <div className={`${styles.clientGrid} stagger-children`}>
          {clients.map((client, i) => (
            <div
              key={i}
              className={`glass-card ${styles.clientCard} reveal ${isVisible ? "visible" : ""}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className={styles.clientLogo}>{client.initial}</div>
              <span className={styles.clientName}>{client.name}</span>
            </div>
          ))}
        </div>

        {/* Stats row */}
        <div className={styles.statsRow}>
          {stats.map((stat, i) => (
            <StatItem key={i} value={stat.value} suffix={stat.suffix} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  );
}
