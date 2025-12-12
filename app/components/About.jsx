"use client"

import { useEffect, useRef } from "react"
import styles from "./About.module.css"

export default function About() {
  const containerRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible)
          }
        })
      },
      { threshold: 0.2 },
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className={styles.about}>
      <div ref={containerRef} className={styles.aboutContainer}>
        <h2 className={styles.sectionTitle}>About Me</h2>
        <p className={styles.aboutText}>
          I'm a passionate developer who loves creating beautiful, functional web experiences that make a difference.
        </p>
        <p className={styles.aboutText}>
          With over 5 years of experience in full-stack development, I've worked with startups and established companies
          to build products that users love. My approach combines technical excellence with thoughtful design, ensuring
          every project is both performant and delightful to use.
        </p>
        <p className={styles.aboutText}>
          When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or
          sharing knowledge with the developer community through writing and speaking engagements.
        </p>
      </div>
    </section>
  )
}
