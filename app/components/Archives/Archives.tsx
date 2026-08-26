"use client";

import { useState } from "react";
import Image from "next/image";
import { archiveEvents } from "@/app/data/portfolio";
import { useIntersectionObserver } from "@/app/hooks/useIntersectionObserver";
import styles from "./Archives.module.css";

const categories = [
  "All Stories",
  "Enterprise & Infrastructure",
  "Hackathons & Sprints",
  "Community & Teamwork",
  "Innovation & Pitches",
];

export default function Archives() {
  const { ref, isVisible } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.1 });
  const [activeCat, setActiveCat] = useState("All Stories");
  const [selectedEvent, setSelectedEvent] = useState<(typeof archiveEvents)[0] | null>(null);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  const filteredEvents = archiveEvents.filter((item) => {
    if (activeCat === "All Stories") return true;
    return item.category === activeCat;
  });

  const openLightbox = (eventItem: (typeof archiveEvents)[0], photoIndex = 0) => {
    setSelectedEvent(eventItem);
    setActivePhotoIdx(photoIndex);
  };

  const closeLightbox = () => {
    setSelectedEvent(null);
    setActivePhotoIdx(0);
  };

  return (
    <section id="archives" className={`section-wrapper ${styles.section}`}>
      <div className={`orb orb-pink ${styles.orbLeft}`} style={{ width: "450px", height: "450px" }} aria-hidden="true" />
      <div className={`orb orb-violet ${styles.orbRight}`} style={{ width: "400px", height: "400px" }} aria-hidden="true" />

      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? "visible" : ""}`}>
          <h2 className="section-title">
            Activity <span>Archives &amp; Stories</span>
          </h2>
          <span className="section-divider" />
          <p className="section-subtitle">
            Behind the scenes: hackathon sprints, enterprise engineering, community leadership, and milestones
          </p>

          {/* Filter Categories */}
          <div className={styles.filterTabs}>
            {categories.map((cat) => (
              <button
                key={cat}
                className={`${styles.tabBtn} ${activeCat === cat ? styles.activeTab : ""}`}
                onClick={() => setActiveCat(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Story Grid */}
        <div className={styles.grid}>
          {filteredEvents.map((item, idx) => (
            <div key={item.id} className={`glass-card ${styles.card}`}>
              {/* Cover Image with Badge */}
              <div className={styles.imageContainer} onClick={() => openLightbox(item, 0)}>
                <Image
                  src={item.coverImage}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  style={{ objectFit: "cover" }}
                  className={styles.coverImg}
                />
                <div className={styles.overlayGradient} />
                <div className={styles.badgeRow}>
                  <span className={styles.badge}>{item.badge}</span>
                  <span className={styles.photoCountBadge}>
                    {item.gallery.length} Photo{item.gallery.length > 1 ? "s" : ""}
                  </span>
                </div>
              </div>

              {/* Card Body & Story */}
              <div className={styles.cardBody}>
                <div className={styles.metaRow}>
                  <span className={styles.metaLoc}>{item.location}</span>
                  <span className={styles.metaDate}>{item.date}</span>
                </div>

                <h3 className={styles.title}>{item.title}</h3>
                <p className={styles.summary}>{item.summary}</p>
                <p className={styles.storyText}>{item.story}</p>

                {/* Skills Gained */}
                <div className={styles.skillsSection}>
                  <span className={styles.skillsLabel}>Technical Takeaways &amp; Skills Gained:</span>
                  <div className={styles.skillsGrid}>
                    {item.skillsGained.map((skill, sIdx) => (
                      <span key={sIdx} className={styles.skillPill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Gallery Button */}
                <div className={styles.cardFooter}>
                  <button className={styles.galleryBtn} onClick={() => openLightbox(item, 0)}>
                    <span>View Event Gallery</span>
                    <span className={styles.btnArrow}>→</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedEvent && (
        <div className={styles.modalBackdrop} onClick={closeLightbox}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button className={styles.closeBtn} onClick={closeLightbox} aria-label="Close modal">
              ✕
            </button>

            <div className={styles.modalHeader}>
              <span className={styles.modalBadge}>{selectedEvent.badge}</span>
              <h3 className={styles.modalTitle}>{selectedEvent.title}</h3>
              <p className={styles.modalSubtitle}>
                {selectedEvent.location} · {selectedEvent.date}
              </p>
            </div>

            {/* Photo Viewport */}
            <div className={styles.photoViewport}>
              <Image
                src={selectedEvent.gallery[activePhotoIdx].url}
                alt={selectedEvent.gallery[activePhotoIdx].caption}
                fill
                sizes="(max-width: 900px) 100vw, 900px"
                style={{ objectFit: "contain" }}
              />

              {/* Prev / Next buttons */}
              {selectedEvent.gallery.length > 1 && (
                <>
                  <button
                    className={`${styles.navBtn} ${styles.prevBtn}`}
                    onClick={() =>
                      setActivePhotoIdx((prev) =>
                        prev === 0 ? selectedEvent.gallery.length - 1 : prev - 1
                      )
                    }
                    aria-label="Previous photo"
                  >
                    ‹
                  </button>
                  <button
                    className={`${styles.navBtn} ${styles.nextBtn}`}
                    onClick={() =>
                      setActivePhotoIdx((prev) =>
                        prev === selectedEvent.gallery.length - 1 ? 0 : prev + 1
                      )
                    }
                    aria-label="Next photo"
                  >
                    ›
                  </button>
                </>
              )}
            </div>

            <div className={styles.captionBar}>
              <div className={styles.captionText}>
                {selectedEvent.gallery[activePhotoIdx].caption}
              </div>
              <div className={styles.photoCounter}>
                {activePhotoIdx + 1} / {selectedEvent.gallery.length}
              </div>
            </div>

            {/* Thumbnail Strip */}
            {selectedEvent.gallery.length > 1 && (
              <div className={styles.thumbStrip}>
                {selectedEvent.gallery.map((g, pIdx) => (
                  <div
                    key={pIdx}
                    className={`${styles.thumbWrap} ${
                      pIdx === activePhotoIdx ? styles.activeThumb : ""
                    }`}
                    onClick={() => setActivePhotoIdx(pIdx)}
                  >
                    <Image src={g.url} alt={g.caption} fill sizes="80px" style={{ objectFit: "cover" }} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
