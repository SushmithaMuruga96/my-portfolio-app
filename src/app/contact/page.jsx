"use client";

import { useState } from "react";
import styles from "./page.module.css";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>Get in touch</p>
        <h1>Let&apos;s work together</h1>
        <p className={styles.intro}>
          Have a project in mind or want to talk about an opportunity? Send a
          message and I&apos;ll get back to you soon.
        </p>
      </section>

      <section className={styles.content}>
        <div className={styles.details}>
          <h2>Contact details</h2>
          <p>
            I&apos;m always open to discussing new projects, creative ideas, or
            opportunities to be part of your team.
          </p>
          <p>Dubai, UAE | +971 586971030</p>
          <a href="mailto:s30496usi@gmail.com">s30496usi@gmail.com</a>
          <a href="https://www.linkedin.com/in/sushmithamurugan/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="https://github.com/SushmithaMuruga96/" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" required />

          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required />

          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="6" required />

          <button type="submit">Send message</button>
          {submitted && (
            <p className={styles.success} role="status">
              Thanks for reaching out. I&apos;ll be in touch soon.
            </p>
          )}
        </form>
      </section>
    </main>
  );
}