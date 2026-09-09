import styles from "./page.module.css";

const menus = ["About", "Experience", "Skills", "Contact"];
const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "TypeScript",
  "React.js",
  "React Redux",
  "RESTful APIs",
  "CI/CD Pipelines",
  "Git",
];

const experience = [
  {
    period: "Mar 2025 - Aug 2025",
    company: "CyberGate Defence",
    role: "Software Developer",
    location: "Abu Dhabi, United Arab Emirates",
    bullets: [
      "Developed a real-time Customer Analytics Dashboard using React.js, AmCharts4, React Hooks, and WebSocket data streams.",
      "Implemented secure Azure MFA authentication and authorization workflows for login and signup.",
      "Improved frontend performance by 40% through lazy loading, code splitting, and optimized React rendering.",
      "Built reusable functional components and custom hooks while collaborating with cybersecurity and backend teams.",
    ],
  },
  {
    period: "Oct 2024 - Dec 2024",
    company: "Miral Experiences",
    role: "Software Developer",
    location: "Abu Dhabi, United Arab Emirates",
    bullets: [
      "Developed responsive UI layouts, email templates, and PDF designs with SCSS, CSS, and HTML5.",
      "Integrated RESTful APIs with React components for dynamic application workflows.",
      "Contributed to Azure DevOps CI/CD pipeline setup, deployments, Agile planning, and cross-browser debugging.",
    ],
  },
  {
    period: "Jan 2023 - Apr 2024",
    company: "Gravity Soft Net LLC Trading",
    role: "Software Developer",
    location: "Dubai, United Arab Emirates",
    bullets: [
      "Built enterprise and e-commerce features using React.js, TypeScript, MUI, and Node.js.",
      "Developed interactive Recharts analytics dashboards and integrated complex RESTful APIs.",
      "Improved page load speed by 40%, increased development efficiency by 20%, and supported Azure App Services deployments.",
    ],
  },
  {
    period: "Mar 2019 - Dec 2022",
    company: "Digital Mobile Innovations",
    role: "Associate Software Developer",
    location: "Chennai, India",
    bullets: [
      "Developed secure government web applications with React.js, Java Spring Boot, SQL, JavaScript, HTML5, and CSS3.",
      "Built real-time steel manufacturing analytics dashboards using Angular and AmCharts4.",
      "Reduced API latency by 15% through optimized frontend-backend interaction and efficient asynchronous data handling.",
    ],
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
            <p className={styles.eyebrow}>
              Frontend developer / Problem solver
            </p>
            <h1>
              Building digital
              <em> experiences</em> that matter.
            </h1>
            <p className={styles.heroText}>
              I&apos;m Sushmitha, a frontend developer with 6 years of
              experience building responsive, scalable, and performance-focused
              applications.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#experience">
                View my work <span aria-hidden="true">↓</span>
              </a>
              <a
                className={styles.secondaryButton}
                href="mailto:s30496usi@gmail.com"
              >
                Get in touch <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className={styles.heroVisual} aria-hidden="true">
            <div className={`${styles.orbit} ${styles.orbitOne}`} />
            <div className={`${styles.orbit} ${styles.orbitTwo}`} />
            <div className={styles.heroBadge}>
              <span>6</span>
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
            <h2>
              Thoughtful code.
              <br />
              <span>Meaningful results.</span>
            </h2>
            <div>
              <p>
                I turn complex ideas into clean, intuitive interfaces. From
                real-time analytics to secure government platforms, I care about
                the details that make products feel effortless.
              </p>
              <div className={styles.stats}>
                <div>
                  <strong>6</strong>
                  <span>Years of experience</span>
                </div>
                <div>
                  <strong>40%</strong>
                  <span>Performance gains</span>
                </div>
                <div>
                  <strong>2</strong>
                  <span>Countries worked in</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className={styles.skillsSection}>
          <div className={styles.sectionLabel}>02 / Toolkit</div>
          <div className={styles.skillsHeader}>
            <h2>
              The tools I use
              <br />
              <span>to bring ideas to life.</span>
            </h2>
            <p>
              Frontend, testing, delivery, and visualization tools used to build
              reliable products across enterprise, government, e-commerce, and
              analytics domains.
            </p>
          </div>
          <div className={styles.skillset}>
            {skills.map((skill, index) => (
              <span key={skill}>
                <b>0{index + 1}</b>
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section id="experience" className={styles.experience}>
          <div className={styles.sectionLabel}>03 / Experience</div>
          <h2>
            A track record of <span>shipping.</span>
          </h2>
          <div className={styles.timeline}>
            {experience.map((item) => (
              <article className={styles.experienceItem} key={item.company}>
                <p className={styles.period}>{item.period}</p>
                <div className={styles.experienceDetails}>
                  <h3>{item.company}</h3>
                  <p className={styles.role}>{item.role}</p>
                  <p className={styles.location}>{item.location}</p>
                  <ul>
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className={styles.education}>
          <div className={styles.sectionLabel}>04 / Education</div>
          <div className={styles.educationContent}>
            <h2>
              Always learning,
              <br />
              <span>always improving.</span>
            </h2>
            <div>
              <h3>Bachelor of Technology / Engineering - Computers</h3>
              <p>Anna University BIT-Campus College, Trichy, Tamil Nadu</p>
              <span>2018 · India</span>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className={styles.footer}>
        <div>
          <p className={styles.footerEyebrow}>Have a project in mind?</p>
          <h2>
            Let&apos;s make something
            <br />
            <span>great together.</span>
          </h2>
        </div>
        <a className={styles.footerEmail} href="mailto:s30496usi@gmail.com">
          s30496usi@gmail.com <span aria-hidden="true">↗</span>
        </a>
        <div className={styles.footerBottom}>
          <p>© {new Date().getFullYear()} Sushmitha Muruganantham</p>
          <div className={styles.footerLink}>
            <a href="https://github.com/" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
