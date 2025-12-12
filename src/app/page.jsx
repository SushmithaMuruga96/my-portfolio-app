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
        <section id="home" className={styles.introduction}>
          {/* <div className={styles.introImage}> */}
          {/* <Image
              src={head}
              alt="picture"
              fill
              // style={{ objectFit: "cover" }}
            /> */}
          {/* <span> */}
          <p>
            I’m Web Developer with 5 years of experience building modern,
            scalable, and user-focused web applications.
          </p>
          {/* </span> */}

          {/* </span> */}
          {/* </div> */}
        </section>
        <section id="tech-stack" className={styles.skills}>
          <h2>Tech Stack</h2>
          <div className={styles.skillset}>
            {skills.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </section>

        <section id="Workhistory" className={styles.Workhistory}>
          <h2>Work History</h2>
          <div className={styles.flex}>
            <div className={styles.outerFlexItem}>
              <div className={styles.flex}>
                <div className={styles.flexItem}>
                  <p> Mar 2025 – Sept 2025</p>
                  <div>
                    <h2> CYBERGATE DEFENSE - ABUDHABI, UAE</h2>
                    <p>
                      Built a real-time Customer Analytics Dashboard using
                      React.js, Amcharts4, and WebSocket-based data feeds,
                      improving user insights for trading and analytics.
                      <br />
                      Implemented Azure MFA authentication and CI/CD pipelines,
                      ensuring secure deployments.
                    </p>
                  </div>
                </div>
              </div>
              <div className={styles.flex}>
                <div className={styles.flexItem}>
                  <p>Jan 2023 – May 2024</p>
                  <div>
                    <h2> DIGITAL MOBILE INNOVATION - CHENNAI, INDIA</h2>
                    <p>
                      Developed Massachusetts Federal Government projects using
                      React.js, Java Spring Boot, and SQL, ensuring secure and
                      scalable web solutions. <br />
                      Built Steel Manufacturing Analytics Dashboards using
                      Angular and Amcharts4, providing real-time production
                      insights.
                    </p>
                  </div>
                </div>
              </div>
              <div className={styles.flex}>
                <div className={styles.flexItem}>
                  <p>Mar 2019 – Dec 2022</p>
                  <div>
                    <h2>GRAVITY SOFTNET TRADING LLC - DUBAI, UAE</h2>
                    <p>
                      Design and Develop software in enterprise level
                      applications and E-commerce platforms using React.js,
                      Node.js, and Material UI. <br />
                      Integrated REST APIs and real-time data components for
                      analytics dashboards using Recharts.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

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
