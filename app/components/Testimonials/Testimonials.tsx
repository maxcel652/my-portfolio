"use client";

import { useState } from "react";
import { testimonials } from "@/app/data/portfolio";
import { useIntersectionObserver } from "@/app/hooks/useIntersectionObserver";
import styles from "./Testimonials.module.css";

function StarRating({ count }: { count: number }) {
  return (
    <div className={styles.stars} aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" fill="currentColor" width="16" height="16" aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const { ref, isVisible } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.1 });

  const prev = () => setActive(p => (p - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive(p => (p + 1) % testimonials.length);

  const t = testimonials[active];

  return (
    <section className={`section-wrapper ${styles.section}`} id="testimonials">
      <div className={`orb orb-pink ${styles.orb}`} style={{ width: "400px", height: "400px" }} aria-hidden="true" />

      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? "visible" : ""}`}>
          <h2 className="section-title">What Clients <span>Say</span></h2>
          <span className="section-divider" />
          <p className="section-subtitle">Kind words from people I&apos;ve worked with</p>
        </div>

        <div className={`reveal ${isVisible ? "visible" : ""} ${styles.carouselWrap}`} style={{ transitionDelay: "100ms" }}>
          {/* Main card */}
          <div className={`glass-card ${styles.quoteCard}`} key={active}>
            <div className={styles.quoteIcon} aria-hidden="true">&ldquo;</div>
            <StarRating count={t.rating} />
            <p className={styles.quote}>{t.quote}</p>
            <div className={styles.author}>
              <div className={styles.authorAvatar}>{t.avatar}</div>
              <div>
                <div className={styles.authorName}>{t.name}</div>
                <div className={styles.authorRole}>{t.role}</div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className={styles.controls}>
            <button onClick={prev} className={styles.arrowBtn} aria-label="Previous testimonial">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <div className={styles.dots}>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`${styles.dot} ${i === active ? styles.dotActive : ""}`}
                  onClick={() => setActive(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button onClick={next} className={styles.arrowBtn} aria-label="Next testimonial">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
