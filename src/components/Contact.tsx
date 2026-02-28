import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <div className={styles.wrapper}>
          {/* Left */}
          <div className={styles.left}>
            <span className="section-label">Get In Touch</span>
            <h2 className="section-title">
              Let&apos;s Build<br />
              <span className="gradient-text">Something Great</span>
            </h2>
            <p className={styles.subtext}>
              Got a project in mind? Whether it&apos;s an LMS, e-commerce store, or a business website — I&apos;d love to help you build it.
            </p>

            <div className={styles.contactItems}>
              <a href="mailto:aryan@example.com" className={`glass-card ${styles.contactItem}`}>
                <span className={styles.contactIcon}>✉️</span>
                <div>
                  <div className={styles.contactLabel}>Email me directly</div>
                  <div className={styles.contactValue}>aryan@example.com</div>
                </div>
                <svg className={styles.arrow} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                </svg>
              </a>

              <a href="https://github.com/aryan-gupta" target="_blank" rel="noopener noreferrer" className={`glass-card ${styles.contactItem}`}>
                <span className={styles.contactIcon}>🐙</span>
                <div>
                  <div className={styles.contactLabel}>GitHub</div>
                  <div className={styles.contactValue}>github.com/aryan-gupta</div>
                </div>
                <svg className={styles.arrow} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                </svg>
              </a>

              <a href="https://linkedin.com/in/aryan-gupta" target="_blank" rel="noopener noreferrer" className={`glass-card ${styles.contactItem}`}>
                <span className={styles.contactIcon}>💼</span>
                <div>
                  <div className={styles.contactLabel}>LinkedIn</div>
                  <div className={styles.contactValue}>linkedin.com/in/aryan-gupta</div>
                </div>
                <svg className={styles.arrow} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Right — CTA card */}
          <div className={styles.right}>
            <div className={`glass-card ${styles.ctaCard}`}>
              <div className={styles.ctaOrb} />
              <span className={styles.ctaEmoji}>🚀</span>
              <h3 className={styles.ctaTitle}>Ready to start?</h3>
              <p className={styles.ctaText}>
                Drop me an email and I&apos;ll get back to you within 24 hours. Let&apos;s turn your idea into reality.
              </p>
              <a href="mailto:aryan@example.com?subject=Project Enquiry" className={styles.ctaBtn}>
                Send me an Email
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="22" y1="2" x2="11" y2="13"/>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
              </a>

              <div className={styles.divider}>or connect on</div>

              <div className={styles.socials}>
                {[
                  { href: "https://twitter.com/aryan_gupta", icon: "𝕏", label: "Twitter" },
                  { href: "https://instagram.com/aryan_gupta", icon: "📸", label: "Instagram" },
                  { href: "https://wa.me/91XXXXXXXXXX", icon: "💬", label: "WhatsApp" },
                ].map(s => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className={styles.socialBtn} title={s.label}>
                    <span>{s.icon}</span>
                  </a>
                ))}
              </div>

              <div className={styles.location}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                Saharanpur, Uttar Pradesh, India
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        <div className="container">
          <div className={styles.footerInner}>
            <span className={styles.footerLogo}>Aryan<span>.</span></span>
            <span className={styles.footerText}>
              © {new Date().getFullYear()} Aryan Gupta · Built with Next.js ❤️
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
