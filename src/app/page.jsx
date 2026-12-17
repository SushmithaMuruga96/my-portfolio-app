import styles from "./page.module.css";
import ScrollReveal from "./ScrollReveal";
import ThemeToggle from "./ThemeToggle";

const menus = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "#contact" },
];
const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React.js",
  "TypeScript",
  "Angular",
  "Redux Toolkit",
  "Redux",
  "React Context API",
  "Material UI",
  "SCSS",
  "RESTful APIs",
  "WebSocket",
  "Recharts",
  "AmCharts4",
  "Git",
];

const experience = [
  {
    period: "Mar 2025 - Aug 2025",
    company: "Cyber Gate Defense",
    role: "Frontend Developer (Contract)",
    location: "Abu Dhabi, United Arab Emirates",
    bullets: [
      "Designed and developed responsive, reusable React.js components for a Customer Analytics Dashboard.",
      "Built interactive data visualizations with AmCharts4 and integrated REST APIs and WebSocket streams for real-time monitoring.",
      "Implemented Azure MFA authentication and authorization, and improved application performance by approximately 40% through lazy loading, code splitting, and render optimization.",
      "Collaborated with backend teams on debugging, code reviews, testing, CI/CD deployments, SEO fundamentals, and WCAG accessibility.",
    ],
  },
  {
    period: "Oct 2024 - Dec 2024",
    company: "Miral Experiences",
    role: "Frontend Developer (Contract)",
    location: "Abu Dhabi, United Arab Emirates",
    bullets: [
      "Developed responsive interfaces for a Yas Island theme park ticket booking platform.",
      "Created reusable UI layouts, email templates, and PDF designs for booking workflows.",
      "Maintained cross-browser compatibility and responsive layouts across screen sizes while collaborating through Azure DevOps and CI/CD.",
    ],
  },
  {
    period: "Jan 2023 - Apr 2024",
    company: "Gravity Soft Net Trading LLC",
    role: "Software Developer",
    location: "Dubai, United Arab Emirates",
    bullets: [
      "Built responsive e-commerce, government jail management, and sales analytics applications using React.js, JavaScript, MUI, and Redux Toolkit.",
      "Developed reusable components for product search, filtering, cart management, location-based features, role-based workflows, and Arabic localization.",
      "Integrated REST APIs and built interactive KPI dashboards and data visualizations using Recharts.",
    ],
  },
  {
    period: "Mar 2019 - Dec 2022",
    company: "Digital Mobile Innovation",
    role: "Associate Software Developer",
    location: "Chennai, India",
    bullets: [
      "Developed responsive interfaces and interactive dashboards for Wild Birds Unlimited, steel manufacturing analytics, and MetaCX.",
      "Built reusable React and Angular dashboard components, KPI cards, filters, and AmCharts4 visualizations.",
      "Integrated REST APIs and AJAX, and collaborated with cross-functional teams, backend developers, and Agile/Scrum teams.",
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
          {menus.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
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
              I&apos;m Sushmitha, a frontend developer with 5+ years of IT
              experience and 4+ years of professional frontend development,
              specializing in React.js and performance-focused user experiences.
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
              <span>5+</span>
              years
              <br />
              crafting
            </div>
            <div className={styles.heroMark}>{"</>"}</div>
          </div>
        </section>

        <ScrollReveal as="section" id="about" className={styles.about}>
          <div className={styles.sectionLabel}>01 / About</div>
          <div className={styles.aboutContent}>
            <h2>
              Thoughtful code.
              <br />
              <span>Meaningful results.</span>
            </h2>
            <div>
              <p>
                I turn complex requirements into clean, responsive interfaces.
                From real-time analytics and secure government platforms to
                e-commerce and ticket booking experiences, I build reusable,
                accessible solutions that remain easy to maintain.
              </p>
              <div className={styles.stats}>
                <div>
                  <strong>5+</strong>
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
        </ScrollReveal>

        <ScrollReveal as="section" id="skills" className={styles.skillsSection}>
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
        </ScrollReveal>

        <ScrollReveal
          as="section"
          id="experience"
          className={styles.experience}
        >
          <div className={styles.sectionLabel}>03 / Experience</div>
          <h2>
            A track record of <span>shipping.</span>
          </h2>
          <div className={styles.timeline}>
            {experience.map((item, index) => (
              <ScrollReveal
                as="article"
                className={styles.experienceItem}
                key={item.company}
                delay={index * 70}
              >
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
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>
        <ScrollReveal as="section" className={styles.education}>
          <div className={styles.sectionLabel}>
            04 / Education & Development
          </div>
          <div className={styles.educationContent}>
            <h2>
              Always learning,
              <br />
              <span>always improving.</span>
            </h2>
            <div>
              <h3>
                Bachelor of Engineering - Computer Science and Engineering
              </h3>
              <p>Anna University, Tamil Nadu, India</p>
              <span>2014 - 2018</span>
              {/* <h3 style={{ marginTop: "28px" }}>Professional Development</h3>
              <p>
                Taking a career break since September 2025 for maternity and
                childcare responsibilities. Currently strengthening React 18,
                Redux Toolkit, REST API integration, reusable components,
                Python, and practical Agentic AI application development.
              </p>
              <span>Available for full-time frontend opportunities</span> */}
            </div>
          </div>
        </ScrollReveal>
      </main>

      <ScrollReveal as="footer" id="contact" className={styles.footer}>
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
            <a
              href="https://github.com/SushmithaMuruga96/"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/sushmithamurugan/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
