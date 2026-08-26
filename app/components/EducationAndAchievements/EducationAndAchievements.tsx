"use client";

import { useState } from "react";
import {
  education,
  hackathons,
  leadership,
  accolades,
  references,
  languagesAndInterests,
} from "@/app/data/portfolio";
import { useIntersectionObserver } from "@/app/hooks/useIntersectionObserver";
import styles from "./EducationAndAchievements.module.css";

export default function EducationAndAchievements() {
  const { ref, isVisible } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.1 });
  const [activeTab, setActiveTab] = useState<"all" | "hackathons" | "education" | "leadership" | "references">("all");

  return (
    <section id="achievements" className={`section-wrapper ${styles.section}`}>
      <div className={`orb orb-pink ${styles.orbLeft}`} style={{ width: "400px", height: "400px" }} aria-hidden="true" />
      <div className={`orb orb-violet ${styles.orbRight}`} style={{ width: "400px", height: "400px" }} aria-hidden="true" />

      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? "visible" : ""}`}>
          <h2 className="section-title">
            Achievements &amp; <span>Education</span>
          </h2>
          <span className="section-divider" />
          <p className="section-subtitle">
            Engineering competitions, academic credentials, leadership roles, certifications, and references
          </p>

          {/* Sub-navigation tabs */}
          <div className={styles.tabNav}>
            <button
              className={`${styles.tabBtn} ${activeTab === "all" ? styles.activeTab : ""}`}
              onClick={() => setActiveTab("all")}
            >
              All Highlights
            </button>
            <button
              className={`${styles.tabBtn} ${activeTab === "hackathons" ? styles.activeTab : ""}`}
              onClick={() => setActiveTab("hackathons")}
            >
              Hackathons &amp; Competitions
            </button>
            <button
              className={`${styles.tabBtn} ${activeTab === "education" ? styles.activeTab : ""}`}
              onClick={() => setActiveTab("education")}
            >
              Education
            </button>
            <button
              className={`${styles.tabBtn} ${activeTab === "leadership" ? styles.activeTab : ""}`}
              onClick={() => setActiveTab("leadership")}
            >
              Leadership &amp; Mentorship
            </button>
            <button
              className={`${styles.tabBtn} ${activeTab === "references" ? styles.activeTab : ""}`}
              onClick={() => setActiveTab("references")}
            >
              References &amp; Certifications
            </button>
          </div>
        </div>

        <div className={styles.contentGrid}>
          {/* HACKATHONS */}
          {(activeTab === "all" || activeTab === "hackathons") && (
            <div className={styles.block}>
              <h3 className={styles.blockTitle}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
                Engineering Competitions &amp; Hackathons
              </h3>
              <div className={styles.cardGrid}>
                {hackathons.map((item, idx) => (
                  <div key={idx} className={`glass-card ${styles.achievementCard}`}>
                    <div className={styles.badgeRow}>
                      <span className={styles.rankBadge}>{item.rank}</span>
                      <span className={styles.typeBadge}>{item.badge}</span>
                    </div>
                    <h4 className={styles.itemTitle}>{item.event}</h4>
                    <p className={styles.itemDesc}>{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* EDUCATION */}
          {(activeTab === "all" || activeTab === "education") && (
            <div className={styles.block}>
              <h3 className={styles.blockTitle}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
                Education &amp; Academic Credentials
              </h3>
              <div className={styles.listGrid}>
                {education.map((edu, idx) => (
                  <div key={idx} className={`glass-card ${styles.eduCard}`}>
                    <div className={styles.eduHeader}>
                      <h4 className={styles.eduDegree}>{edu.degree}</h4>
                      <span className={styles.eduPeriod}>{edu.period}</span>
                    </div>
                    <div className={styles.eduInst}>{edu.institution}</div>
                    <p className={styles.eduDetails}>{edu.details}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* LEADERSHIP */}
          {(activeTab === "all" || activeTab === "leadership") && (
            <div className={styles.block}>
              <h3 className={styles.blockTitle}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
                Leadership &amp; Community Mentorship
              </h3>
              <div className={styles.cardGrid}>
                {leadership.map((lead, idx) => (
                  <div key={idx} className={`glass-card ${styles.leadCard}`}>
                    <h4 className={styles.itemTitle}>{lead.title}</h4>
                    <div className={styles.orgName}>{lead.organization}</div>
                    <p className={styles.itemDesc}>{lead.description}</p>
                    <div className={styles.chipRow}>
                      {lead.highlights.map((h, i) => (
                        <span key={i} className={styles.chip}>
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CERTIFICATIONS & ACCOLADES */}
          {(activeTab === "all" || activeTab === "references") && (
            <div className={styles.block}>
              <h3 className={styles.blockTitle}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                  <circle cx="12" cy="8" r="7" />
                  <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                </svg>
                Certifications &amp; Awards
              </h3>
              <div className={styles.accoladeGrid}>
                {accolades.map((acc, idx) => (
                  <div key={idx} className={`glass-card ${styles.accoladeCard}`}>
                    <div className={styles.accIcon}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                        <path d="M12 15l-2 5l3 -2l3 2l-2 -5" />
                        <circle cx="12" cy="9" r="6" />
                      </svg>
                    </div>
                    <div>
                      <div className={styles.accTitle}>{acc.title}</div>
                      <div className={styles.accIssuer}>
                        {acc.issuer} · <span className={styles.accDate}>{acc.date}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* REFERENCES */}
          {(activeTab === "all" || activeTab === "references") && (
            <div className={styles.block}>
              <h3 className={styles.blockTitle}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <polyline points="16 11 18 13 22 9" />
                </svg>
                Professional References
              </h3>
              <div className={styles.cardGrid}>
                {references.map((refItem, idx) => (
                  <div key={idx} className={`glass-card ${styles.refCard}`}>
                    <div className={styles.refAvatar}>{refItem.name.charAt(0)}</div>
                    <div className={styles.refInfo}>
                      <h4 className={styles.refName}>{refItem.name}</h4>
                      <div className={styles.refTitle}>{refItem.title}</div>
                      <div className={styles.refActions}>
                        {refItem.phone && (
                          <a href={`tel:${refItem.phone}`} className={styles.refLink}>
                            Phone: {refItem.phone}
                          </a>
                        )}
                        {refItem.email && (
                          <a href={`mailto:${refItem.email}`} className={styles.refLink}>
                            Email: {refItem.email}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* LANGUAGES & INTERESTS */}
          {(activeTab === "all" || activeTab === "education") && (
            <div className={styles.block}>
              <h3 className={styles.blockTitle}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                Languages &amp; Technical Interests
              </h3>
              <div className={styles.metaRow}>
                <div className={`glass-card ${styles.metaCard}`}>
                  <h4 className={styles.metaLabel}>Languages</h4>
                  <div className={styles.chipRow}>
                    {languagesAndInterests.languages.map((lang, idx) => (
                      <span key={idx} className={styles.metaChip}>
                        {lang.name} — {lang.level}
                      </span>
                    ))}
                  </div>
                </div>
                <div className={`glass-card ${styles.metaCard}`}>
                  <h4 className={styles.metaLabel}>Interests &amp; Focus Areas</h4>
                  <div className={styles.chipRow}>
                    {languagesAndInterests.interests.map((interest, idx) => (
                      <span key={idx} className={styles.metaChip}>
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
