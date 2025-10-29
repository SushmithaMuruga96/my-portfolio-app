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
              <h2>Software Developer</h2>
              <p>React JS • JavaScript • UI/UX</p>
              <button>
                <a href="project">Explore My Work</a>
              </button>
            </span>

            {/* </span> */}
          </div>
        </section>

        {/* About Section */}
        <section id="about" className={styles.about}>
          {/* <img src="/profile.jpg" alt="my-profile-picture" /> */}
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
        <section id="services" className={styles.services}>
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
        </section>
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
