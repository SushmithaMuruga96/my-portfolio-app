import ProjectCard from "../ProjectCard";
import homeStyles from "../page.module.css";
import ScrollReveal from "../ScrollReveal";
import ThemeToggle from "../ThemeToggle";
import styles from "./page.module.css";

export default function Projects() {
  return (
    <main className={styles.page}>
      <header className={homeStyles.navbar}>
        <a className={homeStyles.logo} href="/" aria-label="Sushmitha home">
          SM<span>.</span>
        </a>
        <nav className={homeStyles.menus} aria-label="Main navigation">
          <a href="/#about">About</a>
          <a href="/#experience">Experience</a>
          <a href="/#skills">Skills</a>
          <a href="/projects">Projects</a>
          <a href="/#contact">Contact</a>
        </nav>
        <ThemeToggle />
        <a className={homeStyles.navCta} href="mailto:s30496usi@gmail.com">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </a>
      </header>

      <ScrollReveal as="section" className={styles.hero}>
        <p>Portfolio / Selected work</p>
        <h1>
          Projects built with
          <span> purpose.</span>
        </h1>
      </ScrollReveal>

      <section className={styles.projectGrid} aria-label="Project cards">
        <ScrollReveal delay={0}>
          <ProjectCard
            title="Customer Analytics Dashboard"
            description="A real-time React.js analytics application with AmCharts4 visualizations, REST API and WebSocket integration, Azure MFA security, and approximately 40% improved performance."
            images={["/images/customerAnalytics.jpeg"]}
            link=""
          />
        </ScrollReveal>
        <ScrollReveal delay={80}>
          <ProjectCard
            title="E-commerce "
            description="Product search and filtering, cart management, role-based workflows, Redux state management, REST APIs, and Arabic localization with i18next."
            images={["/images/Ecommerce.png"]}
            link="https://fazaastores.com/"
          />
        </ScrollReveal>
        {/* <ProjectCard
          title="Yas Island Ticket Booking Platform"
          description="Responsive booking workflows, reusable interfaces, email templates, and PDF designs built for a high-visibility theme park platform."
          images={["/images/head.png", "/images/Image7.jpeg"]}
          link=""
        /> */}

        <ScrollReveal delay={160}>
          <ProjectCard
            title="Sales & Business Analytics"
            description="Interactive KPI cards and dashboards using React.js, Angular, Recharts, AmCharts4, filters, and reusable data visualizations."
            images={["/images/SalesandBusiness.jpeg"]}
            link=""
          />
        </ScrollReveal>
        <ScrollReveal delay={240}>
          <ProjectCard
            title="Tabs Switcher Component"
            description="An accessible and reusable React component demonstrating tab state management and interactive content switching."
            images={["/images/tabswitch.png"]}
            link="/tabswitch"
          />
        </ScrollReveal>
      </section>
    </main>
  );
}
