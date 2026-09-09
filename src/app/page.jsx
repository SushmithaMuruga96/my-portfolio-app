import styles from "./page.module.css";

const menus = ["About", "Experience", "Contact"];
const skills = ["React", "Next.js", "JavaScript", "TypeScript", "Node.js", "Java"];

const experience = [
  {
    period: "Mar 2025 - Sept 2025",
    company: "Cybergate Defense",
    location: "Abu Dhabi, UAE",
    description:
      "Built a real-time Customer Analytics Dashboard with React.js, AmCharts4, and WebSocket data feeds. Implemented Azure MFA authentication and CI/CD pipelines for secure deployments.",
  },
  {
    period: "Jan 2023 - May 2024",
    company: "Digital Mobile Innovation",
    location: "Chennai, India",
    description:
      "Delivered Massachusetts Federal Government projects with React.js, Java Spring Boot, and SQL, alongside real-time steel manufacturing dashboards using Angular and AmCharts4.",
  },
  {
    period: "Mar 2019 - Dec 2022",
    company: "Gravity Softnet Trading LLC",
    location: "Dubai, UAE",
    description:
      "Designed enterprise applications and e-commerce platforms with React.js, Node.js, and Material UI. Integrated REST APIs and live analytics dashboards with Recharts.",
  },
];

export default function Home() {
  return (
    <div className={styles.container}>
      <header className={styles.navbar}>
        <a className={styles.logo} href="#home" aria-label="Sushmitha home">
          SM<span>.</span>
        </a>
        <nav className={styles.menus} aria-label="Main navigation">
          {menus.map((text) => (
            <a key={text} href={`#${text.toLowerCase()}`}>
              {text}
            </a>
          ))}
        </nav>
        <a className={styles.navCta} href="mailto:s30496usi@gmail.com">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main>
        <section id="home" className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Frontend developer / Problem solver</p>
            <h1>
              Building digital
              <em> experiences</em> that matter.
            </h1>
            <p className={styles.heroText}>
              I&apos;m Sushmitha, a web developer with 5 years of experience
              creating modern, scalable, and user-focused applications.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#experience">
                View my work <span aria-hidden="true">↓</span>
              </a>
              <a className={styles.secondaryButton} href="mailto:s30496usi@gmail.com">
                Get in touch <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className={styles.heroVisual} aria-hidden="true">
            <div className={`${styles.orbit} ${styles.orbitOne}`} />
            <div className={`${styles.orbit} ${styles.orbitTwo}`} />
            <div className={styles.heroBadge}>
              <span>5+</span>
              years
              <br />
              crafting
            </div>
            <div className={styles.heroMark}>{"</>"}</div>
          </div>
        </section>

        <section id="about" className={styles.about}>
          <div className={styles.sectionLabel}>01 / About</div>
          <div className={styles.aboutContent}>
            <h2>Thoughtful code.<br /><span>Meaningful results.</span></h2>
            <div>
              <p>
                I turn complex ideas into clean, intuitive interfaces. From
                real-time analytics to secure government platforms, I care
                about the details that make products feel effortless.
              </p>
              <div className={styles.stats}>
                <div><strong>15+</strong><span>Projects delivered</span></div>
                <div><strong>3</strong><span>Countries worked in</span></div>
                <div><strong>100%</strong><span>Curiosity driven</span></div>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className={styles.skillsSection}>
          <div className={styles.sectionLabel}>02 / Toolkit</div>
          <div className={styles.skillsHeader}>
            <h2>The tools I use<br /><span>to bring ideas to life.</span></h2>
            <p>A flexible toolkit for building fast, accessible, and reliable web experiences.</p>
          </div>
          <div className={styles.skillset}>
            {skills.map((skill, index) => (
              <span key={skill}><b>0{index + 1}</b>{skill}</span>
            ))}
          </div>
        </section>

        <section id="experience" className={styles.experience}>
          <div className={styles.sectionLabel}>03 / Experience</div>
          <h2>A track record of <span>shipping.</span></h2>
          <div className={styles.timeline}>
            {experience.map((item) => (
              <article className={styles.experienceItem} key={item.company}>
                <p className={styles.period}>{item.period}</p>
                <div className={styles.experienceDetails}>
                  <h3>{item.company}</h3>
                  <p className={styles.location}>{item.location}</p>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer id="contact" className={styles.footer}>
        <div>
          <p className={styles.footerEyebrow}>Have a project in mind?</p>
          <h2>Let&apos;s make something<br /><span>great together.</span></h2>
        </div>
        <a className={styles.footerEmail} href="mailto:s30496usi@gmail.com">
          s30496usi@gmail.com <span aria-hidden="true">↗</span>
        </a>
        <div className={styles.footerBottom}>
          <p>© {new Date().getFullYear()} Sushmitha Muruganantham</p>
          <div className={styles.footerLink}>
            <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
