import React from "react";
import styles from "./page.module.css";
import Image from "next/image";
import ecom from "../../public/images/ecom.jpg";
import business from "../../public/images/business.jpg";
import head from "../../public/images/head.png";

const menus = ["About", "Projects", "Contact"];
const skills = [
  "React",
  "Angular",
  "JavaScript",
  "TypeScript",
  "Next.js",
  "Redux",
  "Node.js",
  "Java",
];
const Services = [
  {
    title: "Frontend Development",
    desc: "Building responsive and modern web applications with React, Angular, and Next.js.",
    img: ecom,
  },
  {
    title: "Backend Support",
    desc: "Providing API integration and backend support with Node.js and Java.",
    img: business,
  },
];

// const backgroundImageStyle = {
//   backgroundImage: `url('/images/head.png')`,
//   backgroundSize: "cover",
//   backgroundPosition: "center",
//   backgroundRepeat: "no-repeat",
//   width: "100%",
//   height: "100%",
// };
export default function Home() {
  return (
    <div className={styles.container}>
      {/* Navbar */}
      <nav className={styles.navbar}>
        <div>
          <h1 className={styles.logo}>Sushmitha Muruganantham</h1>
          <div className={styles.menus}>
            {menus.map((text) => (
              <button key={text}>
                <a href={`#${text.toLowerCase()}`}>{text}</a>
              </button>
            ))}
          </div>
        </div>
      </nav>
      <div className={styles.mainContent}>
        {/* <Image
          src={head}
          alt="picture"
          fill
          // style={{ objectFit: "cover" }}
        /> */}
        {/* Intro Section */}
        <section id="home" className={styles.introduction}>
          <div className={styles.introImage}>
            <Image
              src={head}
              alt="picture"
              fill
              // style={{ objectFit: "cover" }}
            />
            <span>
              {/* <h2>Software Developer</h2> */}
              <p>React JS • JavaScript • UI/UX</p>
              {/* <button>
                <a href="project">Explore My Work</a>
              </button> */}
              {/* <h2>About Me</h2> */}
              <p>
                I’m Sushmitha, a Frontend Developer with 5 years of experience
                building modern, scalable, and user-focused web applications. I
                specialize in ReactJS, Angular, and UI/UX, creating intuitive
                interfaces and performance-optimized designs that drive user
                engagement..
              </p>
              <p>
                I enjoy transforming complex ideas into simple, beautiful
                interfaces and collaborating closely with teams to bring designs
                to life.
              </p>{" "}
            </span>

            {/* </span> */}
          </div>
        </section>

        {/* About Section */}
        {/* <section id="about" className={styles.about}>
          <h2>About Me</h2>
          <p>
            I’m Sushmitha, a Frontend Developer with 5 years of experience
            building modern, scalable, and user-focused web applications. I
            specialize in ReactJS, Angular, and UI/UX, creating intuitive
            interfaces and performance-optimized designs that drive user
            engagement..
          </p>
          <p>
            I enjoy transforming complex ideas into simple, beautiful interfaces
            and collaborating closely with teams to bring designs to life.
          </p>{" "}
        </section> */}

        <section id="Workhistory" className={styles.Workhistory}>
          <h2>Work History</h2>
          <div className={styles.flex}>
            <div className={styles.flexItem}>
              SOFTWARE DEVELOPER | CYBERGATE DEFENSE |ABUDHABI, UAE Mar 2025 –
              Sept 2025
              <ul>
                <li>
                  {" "}
                  Built a real-time Customer Analytics Dashboard using React.js,
                  Amcharts4, and WebSocket-based data feeds, improving user
                  insights for trading and analytics.
                </li>
                <li>
                  Implemented Azure MFA authentication and CI/CD pipelines,
                  ensuring secure deployments.
                </li>
                <li>
                  Optimized web performance with lazy loading and code
                  splitting, achieving 40% faster load times
                </li>
                <li>
                  Collaborated with backend teams on REST API integrations,
                  enhancing real-time data accuracy.
                </li>
                <li>
                  Built Email templates, PDF designs and website features using
                  CSS preprocessors SCSS.
                </li>
                <li>
                  Followed Agile methodology, participated in code reviews, and
                  contributed to frontend architecture design for scalable
                  systems
                </li>
              </ul>
              ASSOCIATE SOFTWARE DEVELOPER | DIGITAL MOBILE INNOVATION |
              CHENNAI, INDIA Mar 2019 – Dec 2022
              <ul>
                <li>
                  Developed Massachusetts Federal Government projects using
                  React.js, Java Spring Boot, and SQL, ensuring secure and
                  scalable web solutions.
                </li>
                <li>
                  Built Steel Manufacturing Analytics Dashboards using Angular
                  and Amcharts4, providing real-time production insights.
                </li>
                <li>
                  Implemented AJAX and WebSocket techniques for smooth and
                  real-time communication between front and backend systems.
                </li>
                <li>
                  Followed Agile development practices and participated in
                  sprint planning and testing cycles.
                </li>
                <li>
                  Delivered complex data visualization dashboards that improved
                  business analytics.
                </li>
                <li>
                  Improved frontend-backend integration and reduced API latency
                  by 15%.
                </li>
              </ul>{" "}
            </div>
            <div className={`${styles.flexItem} ${styles.verticalbar}`}></div>
            <div className={styles.flexItem}>
              SOFTWARE DEVELOPER | GRAVITY SOFTNET TRADING LLC | DUBAI, UAE Jan
              2023 – May 2024
              <ul>
                <li>
                  {" "}
                  Design and Develop software in enterprise level applications
                  and E-commerce platforms using React.js, Node.js, and Material
                  UI.
                </li>
                <li>
                  Integrated REST APIs and real-time data components for
                  analytics dashboards using Recharts.
                </li>
                <li>
                  Enhanced UI performance and implemented frontend security
                  practices to ensure safe data transactions.
                </li>
                <li>
                  Created reusable and adaptive UI components, ensuring brand
                  consistency across modules.
                </li>
                <li>
                  Collaborated with backend teams on REST API integrations,
                  enhancing real-time data accuracy.
                </li>
                <li>
                  Built Email templates, PDF designs and website features using
                  CSS preprocessors SCSS.
                </li>
                <li>
                  Deployed scalable solutions via Azure App Services and CI/CD
                  pipelines, collaborating closely with backend and product
                  teams.
                </li>
                <li>
                  Improved team productivity by 20% through reusable React
                  components and optimized workflows.
                </li>
                <li>
                  Hands experience in unit testing with Jest and React Testing
                  library
                </li>
              </ul>{" "}
            </div>
          </div>
        </section>

        {/* Tech Stack Section */}
        <section id="tech-stack" className={styles.skills}>
          <div className={styles.skillset}>
            <h2>Tech Stack</h2>
            <div>
              {skills.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        {/* <section id="services" className={styles.services}>
          <h2>Services</h2>
          {Services.map((item) => (
            <div key={item.title} className={styles.gridContainer}>
              <div className={styles.gridItem}>
                <div className={styles.ImageWrapper}>
                  <Image
                    src={item.img}
                    alt="picture"
                    width={350}
                    height={350}
                    className={styles.img}
                  />
                </div>
              </div>
              <div className={styles.gridItem}>
                <div className={styles.serviceCard}>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </section> */}
      </div>
      {/* Footer */}
      <footer className={styles.footer}>
        <div>
          <p>© {new Date().getFullYear()} Sushmitha Muruganantham</p>
          <div className={styles.footerLink}>
            <a href="https://github.com/" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href="mailto:s30496usi@gmail.com">Email</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
