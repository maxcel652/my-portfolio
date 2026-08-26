"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { personalInfo } from "@/app/data/portfolio";
import styles from "./Navbar.module.css";

const navLinks = [
  { href: "/",           label: "Home"         },
  { href: "/about",      label: "About"        },
  { href: "/skills",     label: "Skills"       },
  { href: "/experience", label: "Experience"   },
  { href: "/projects",   label: "Projects"     },
  { href: "/archives",   label: "Archives"     },
  { href: "/achievements", label: "Achievements"},
  { href: "/contact",    label: "Hire Me"      },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on resize
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) setMenuOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`} role="navigation">
      <div className={`container ${styles.inner}`}>
        {/* Logo */}
        <Link
          href="/"
          className={styles.logo}
          onClick={() => setMenuOpen(false)}
          aria-label="Home"
        >
          <span className={styles.logoTag}>&lt;</span>
          Dev
          <span className={styles.logoTag}>/&gt;</span>
        </Link>

        {/* Desktop links */}
        <ul className={styles.links} role="list">
          {navLinks.map(link => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`${styles.link} ${pathname === link.href ? styles.active : ""}`}
              >
                {link.label}
                <span className={styles.linkUnderline} />
              </Link>
            </li>
          ))}
        </ul>

        {/* CV download */}
        <a
          href={personalInfo.cvUrl}
          download
          className={`btn btn-primary ${styles.cvBtn}`}
          id="nav-cv-download"
        >
          Download CV
        </a>

        {/* Hamburger */}
        <button
          className={`${styles.hamburger} ${menuOpen ? styles.open : ""}`}
          onClick={() => setMenuOpen(p => !p)}
          aria-label="Toggle mobile menu"
          aria-expanded={menuOpen}
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileOpen : ""}`} role="dialog">
        <ul role="list">
          {navLinks.map(link => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`${styles.mobileLink} ${pathname === link.href ? styles.active : ""}`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <a
          href={personalInfo.cvUrl}
          download
          className={`btn btn-primary ${styles.mobileCvBtn}`}
        >
          Download CV
        </a>
      </div>
    </nav>
  );
}
