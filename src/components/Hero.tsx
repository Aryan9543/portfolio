"use client";
import { useEffect, useRef } from "react";
import styles from "./Hero.module.css";

const ROLES = ["Full Stack Developer", "Freelancer", "LMS Builder", "E-Commerce Dev", "Next.js Expert"];

export default function Hero() {
  const roleRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let roleIdx = 0, charIdx = 0, deleting = false;
    const el = roleRef.current;
    if (!el) return;

    const type = () => {
      const current = ROLES[roleIdx];
      if (!deleting) {
        el.textContent = current.slice(0, ++charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(type, 1800);
          return;
        }
      } else {
        el.textContent = current.slice(0, --charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % ROLES.length;
        }
      }
      setTimeout(type, deleting ? 45 : 90);
    };
    const t = setTimeout(type, 600);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className={styles.hero} id="hero">
      {/* Animated bg orbs */}
      <div className={styles.orb1} />
      <div className={styles.orb2} />
      <div className={styles.orb3} />

      {/* Grid lines */}
      <div className={styles.grid} />

      <div className={`container ${styles.content}`}>
        {/* Avatar */}
        <div className={`${styles.avatarWrap} animate-fadeUp delay-1`}>
          <div className={styles.avatarRing} />
          <div className={styles.avatar}>
            <span className={styles.avatarEmoji}>👨‍💻</span>
          </div>
          <div className={styles.statusBadge}>
            <span className={styles.statusDot} />
            Available for work
          </div>
        </div>

        {/* Text */}
        <div className={styles.textBlock}>
          <span className={`section-label animate-fadeUp delay-2`}>
            👋 Hey there, I&apos;m
          </span>

          <h1 className={`${styles.name} animate-fadeUp delay-3`}>
            Aryan<br />
            <span className="gradient-text">Gupta</span>
          </h1>

          <div className={`${styles.roleRow} animate-fadeUp delay-4`}>
            <span className={styles.roleStatic}>I build </span>
            <span className={styles.roleTyped} ref={roleRef} />
            <span className={styles.cursor}>|</span>
          </div>

          <p className={`${styles.bio} animate-fadeUp delay-5`}>
            Crafting high-performance web apps from{" "}
            <span className={styles.location}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{display:'inline',verticalAlign:'middle',marginRight:'3px'}}>
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              Saharanpur, UP
            </span>
            . Specialising in LMS platforms, e-commerce &amp; scalable full-stack solutions.
          </p>

          <div className={`${styles.actions} animate-fadeUp delay-6`}>
            <a href="#projects" className={styles.primaryBtn}>
              View My Work
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </a>
            <a href="mailto:aryan@example.com" className={styles.secondaryBtn}>
              Let&apos;s Talk
            </a>
          </div>

          {/* Quick stats */}
          <div className={`${styles.stats} animate-fadeUp delay-7`}>
            {[
              { num: "2+", label: "Years Exp." },
              { num: "20+", label: "Projects" },
              { num: "10+", label: "Happy Clients" },
              { num: "∞", label: "Coffee ☕" },
            ].map(s => (
              <div key={s.label} className={`glass-card ${styles.statCard}`}>
                <span className={styles.statNum}>{s.num}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={`${styles.scrollHint} animate-fadeIn delay-8`}>
        <div className={styles.mouse}>
          <div className={styles.wheel} />
        </div>
        <span>Scroll</span>
      </div>
    </section>
  );
}
