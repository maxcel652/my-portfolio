"use client";

import { useState, FormEvent } from "react";
import { personalInfo } from "@/app/data/portfolio";
import { useIntersectionObserver } from "@/app/hooks/useIntersectionObserver";
import styles from "./Contact.module.css";

type Status = "idle" | "sending" | "sent" | "error";

const contactItems = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.62 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
    label: "Phone / WhatsApp",
    value: personalInfo.phone,
    href: `https://wa.me/${personalInfo.phone.replace(/\D/g, "")}`,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    label: "Location",
    value: personalInfo.location,
    href: null,
  },
];

export default function Contact() {
  const [form,   setForm]   = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const { ref, isVisible }  = useIntersectionObserver<HTMLDivElement>({ threshold: 0.1 });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) {
      alert("Please fill in all the required fields.");
      return;
    }
    
    setStatus("sending");
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "YOUR_ACCESS_KEY_HERE",
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
          from_name: "Portfolio Contact Form",
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus("sent");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }

    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <section id="contact" className={`section-wrapper ${styles.section}`}>
      <div className={`orb orb-pink   ${styles.orbLeft}`}  style={{ width: "400px", height: "400px" }} aria-hidden="true" />
      <div className={`orb orb-violet ${styles.orbRight}`} style={{ width: "300px", height: "300px" }} aria-hidden="true" />

      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? "visible" : ""}`}>
          <h2 className="section-title">Let&apos;s <span>Connect</span></h2>
          <span className="section-divider" />
          <p className="section-subtitle">
            Have a project in mind or want to hire me? I&apos;d love to hear from you.
          </p>
        </div>

        <div className={styles.grid}>
          {/* Left — contact info */}
          <div className={`reveal-left ${isVisible ? "visible" : ""} ${styles.infoCol}`}
               style={{ transitionDelay: "100ms" }}>
            <h3 className={styles.infoTitle}>Get in touch</h3>
            <p className={styles.infoText}>
              I&apos;m currently open to new opportunities and freelance projects.
              Whether you have a question or just want to say hello — my inbox is always open!
            </p>

            <ul className={styles.contactList}>
              {contactItems.map((item, i) => (
                <li key={i} className={`glass-card ${styles.contactItem}`}>
                  <div className={styles.contactIcon}>{item.icon}</div>
                  <div>
                    <div className={styles.contactLabel}>{item.label}</div>
                    {item.href ? (
                      <a href={item.href} className={styles.contactValue} target="_blank" rel="noopener noreferrer">
                        {item.value}
                      </a>
                    ) : (
                      <span className={styles.contactValue}>{item.value}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            {/* Social links */}
            <div className={styles.socials}>
              <a href={personalInfo.github}   target="_blank" rel="noopener noreferrer" className={styles.socialBtn} aria-label="GitHub">
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                </svg>
                GitHub
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className={styles.socialBtn} aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn
              </a>
            </div>
          </div>

          {/* Right — form */}
          <div className={`reveal-right ${isVisible ? "visible" : ""} ${styles.formCol}`}
               style={{ transitionDelay: "200ms" }}>
            <form onSubmit={handleSubmit} className={`glass-card ${styles.form}`} noValidate>
              <div className={styles.formRow}>
                <div className={styles.field}>
                  <label htmlFor="name" className={styles.label}>Full Name</label>
                  <input
                    id="name" name="name" type="text"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className={styles.input}
                    aria-required="true"
                  />
                </div>
                <div className={styles.field}>
                  <label htmlFor="email" className={styles.label}>Email Address</label>
                  <input
                    id="email" name="email" type="email"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className={styles.input}
                    aria-required="true"
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="subject" className={styles.label}>Subject</label>
                <input
                  id="subject" name="subject" type="text"
                  placeholder="Project enquiry..."
                  value={form.subject}
                  onChange={handleChange}
                  required
                  className={styles.input}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="message" className={styles.label}>Message</label>
                <textarea
                  id="message" name="message"
                  placeholder="Tell me about your project..."
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className={`${styles.input} ${styles.textarea}`}
                  aria-required="true"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending" || status === "sent"}
                className={`btn btn-primary ${styles.submitBtn}`}
                id="contact-submit"
              >
                {status === "sending" && <><span className={styles.spinner} /> Sending…</>}
                {status === "sent"    && <>✓ Message sent!</>}
                {status === "error"   && <>✗ Failed — try again</>}
                {status === "idle"    && <>Send Message <span aria-hidden="true">→</span></>}
              </button>

              {status === "sent" && (
                <p className={styles.successMsg} role="status">
                  🎉 Thank you! I&apos;ll get back to you within 24 hours.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
