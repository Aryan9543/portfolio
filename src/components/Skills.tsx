"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./Skills.module.css";

const SKILLS = [
  { name: "Next.js",    icon: "▲", level: 95, category: "Frontend" },
  { name: "React.js",   icon: "⚛",  level: 92, category: "Frontend" },
  { name: "TypeScript", icon: "TS", level: 85, category: "Frontend" },
  { name: "Node.js",    icon: "🟢", level: 90, category: "Backend" },
  { name: "Express",    icon: "⚡", level: 88, category: "Backend" },
  { name: "MongoDB",    icon: "🍃", level: 87, category: "Backend" },
  { name: "Mongoose",   icon: "🔗", level: 85, category: "Backend" },
  { name: "Prisma",     icon: "◈",  level: 80, category: "Backend" },
  { name: "GraphQL",    icon: "◉",  level: 78, category: "Backend" },
  { name: "REST APIs",  icon: "🔌", level: 92, category: "Backend" },
  { name: "Git/GitHub", icon: "🐙", level: 90, category: "Tools" },
  { name: "Tailwind",   icon: "💨", level: 88, category: "Frontend" },
];

const WHAT_I_BUILD = [
  { icon: "🎓", title: "LMS Platforms",       desc: "Fully functional learning management systems with courses, quizzes, progress tracking" },
  { icon: "🛒", title: "E-Commerce",           desc: "Complete online stores with cart, payments, inventory & order management" },
  { icon: "⚡", title: "Quick Commerce",       desc: "Fast-delivery platforms with real-time tracking & dynamic pricing" },
  { icon: "🌐", title: "Business Websites",    desc: "Professional, SEO-optimised sites that convert visitors to clients" },
  { icon: "💼", title: "Portfolio Sites",      desc: "Stunning developer & agency portfolios that win clients" },
  { icon: "🔧", title: "Custom Web Apps",      desc: "Bespoke full-stack solutions tailored to your business needs" },
];

export default function Skills() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="section" id="skills" ref={ref}>
      <div className="container">
        <div className={styles.header}>
          <span className="section-label">What I Know</span>
          <h2 className="section-title">Skills & <span className="gradient-text">Expertise</span></h2>
          <p className="section-subtitle">Battle-tested technologies I use to build production-grade applications.</p>
        </div>

        {/* Skill chips with bars */}
        <div className={styles.skillsGrid}>
          {SKILLS.map((s, i) => (
            <div
              key={s.name}
              className={`glass-card ${styles.skillCard}`}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className={styles.skillTop}>
                <div className={styles.skillIcon}>{s.icon}</div>
                <div>
                  <div className={styles.skillName}>{s.name}</div>
                  <div className={styles.skillCategory}>{s.category}</div>
                </div>
                <span className={styles.skillPct}>{s.level}%</span>
              </div>
              <div className={styles.barBg}>
                <div
                  className={styles.barFill}
                  style={{
                    width: visible ? `${s.level}%` : "0%",
                    transitionDelay: `${i * 0.05 + 0.3}s`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* What I build */}
        <div className={styles.buildHeader}>
          <span className="section-label">What I Build</span>
          <h2 className="section-title">Services <span className="gradient-text">I Offer</span></h2>
        </div>

        <div className={styles.buildGrid}>
          {WHAT_I_BUILD.map((item, i) => (
            <div
              key={item.title}
              className={`glass-card ${styles.buildCard}`}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <span className={styles.buildIcon}>{item.icon}</span>
              <h3 className={styles.buildTitle}>{item.title}</h3>
              <p className={styles.buildDesc}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
