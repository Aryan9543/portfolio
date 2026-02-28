"use client";
import styles from "./Projects.module.css";

const PROJECTS = [
  {
    title: "SkillForge LMS",
    desc: "Fully functional Learning Management System with course creation, video streaming, quizzes, progress tracking, and Stripe payments.",
    tags: ["Next.js", "Node.js", "MongoDB", "Stripe", "Cloudinary"],
    emoji: "🎓",
    highlight: true,
    github: "#",
    live: "#",
    type: "LMS Platform",
  },
  {
    title: "SwiftCart E-Commerce",
    desc: "Full-stack e-commerce platform with product management, cart, wishlist, orders, admin dashboard and Razorpay integration.",
    tags: ["Next.js", "Prisma", "PostgreSQL", "Razorpay"],
    emoji: "🛒",
    highlight: false,
    github: "#",
    live: "#",
    type: "E-Commerce",
  },
  {
    title: "QuickDrop Commerce",
    desc: "Quick-commerce delivery app with real-time order tracking, dynamic pricing, delivery agent management.",
    tags: ["React", "Express", "MongoDB", "Socket.io"],
    emoji: "⚡",
    highlight: false,
    github: "#",
    live: "#",
    type: "Quick Commerce",
  },
  {
    title: "ProBiz Website Builder",
    desc: "Business website builder with CMS, SEO tools, analytics dashboard and multi-tenant support.",
    tags: ["Next.js", "GraphQL", "Mongoose", "Tailwind"],
    emoji: "🌐",
    highlight: false,
    github: "#",
    live: "#",
    type: "Business Website",
  },
  {
    title: "DevFolio Platform",
    desc: "Portfolio platform for developers — automated GitHub project imports, skill graphs, custom domains.",
    tags: ["Next.js", "GitHub API", "Prisma", "Vercel"],
    emoji: "💼",
    highlight: false,
    github: "#",
    live: "#",
    type: "SaaS",
  },
  {
    title: "GraphQL API Gateway",
    desc: "Production-ready API gateway with authentication, rate limiting, caching, and real-time subscriptions.",
    tags: ["GraphQL", "Node.js", "Redis", "JWT"],
    emoji: "🔧",
    highlight: false,
    github: "#",
    live: "#",
    type: "Backend",
  },
];

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <span className="section-label">What I&apos;ve Built</span>
        <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>
        <p className="section-subtitle" style={{ marginBottom: "52px" }}>
          Real-world projects — each one solving a real problem with clean, scalable code.
        </p>

        <div className={styles.grid}>
          {PROJECTS.map((p, i) => (
            <div
              key={p.title}
              className={`glass-card ${styles.card} ${p.highlight ? styles.highlighted : ""}`}
            >
              {p.highlight && <div className={styles.featuredBadge}>⭐ Featured</div>}
              <div className={styles.cardTop}>
                <span className={styles.emoji}>{p.emoji}</span>
                <span className={styles.type}>{p.type}</span>
              </div>
              <h3 className={styles.title}>{p.title}</h3>
              <p className={styles.desc}>{p.desc}</p>
              <div className={styles.tags}>
                {p.tags.map(t => (
                  <span key={t} className={styles.tag}>{t}</span>
                ))}
              </div>
              <div className={styles.links}>
                <a href={p.github} className={styles.linkBtn}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.386-1.332-1.755-1.332-1.755-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.236 1.84 1.236 1.07 1.835 2.807 1.305 3.495.998.107-.776.418-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.468-2.38 1.235-3.22-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.3 1.23A11.51 11.51 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.29-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.91 1.235 3.22 0 4.61-2.807 5.625-5.48 5.92.43.372.823 1.102.823 2.222 0 1.606-.015 2.898-.015 3.293 0 .32.216.694.825.576C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                  GitHub
                </a>
                <a href={p.live} className={styles.liveBtnStyle}>
                  Live Demo
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
