"use client"

import styles from "./Hero.module.css"

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.heroContainer}>
        <div className={styles.heroContent}>
          <p className={styles.greeting}>👋 Hello, I'm John Doe</p>
          <h1 className={styles.title}>Building Digital Experiences</h1>
          <h2 className={styles.subtitle}>Full-Stack Developer & Designer</h2>
          <p className={styles.description}>
            I create beautiful, performant web applications with modern technologies. Specializing in React, Next.js,
            and thoughtful user experiences.
          </p>
          <div className={styles.locationPill}>📍 Nairobi, Kenya</div>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={styles.ctaButton}>
            See My GitHub
          </a>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.projectCard}>
            <img src="/modern-dashboard-ui.png" alt="Project preview" className={styles.cardImage} />
          </div>
          <div className={styles.projectCard}>
            <img src="/mobile-app-interface.png" alt="Project preview" className={styles.cardImage} />
          </div>
          <div className={styles.projectCard}>
            <img src="/web-application-design.jpg" alt="Project preview" className={styles.cardImage} />
          </div>
        </div>
      </div>
    </section>
  )
}
