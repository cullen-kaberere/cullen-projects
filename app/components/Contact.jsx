"use client"

import { useEffect, useRef } from "react"
import styles from "./Contact.module.css"

export default function Contact() {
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
      { threshold: 0.3 },
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="contact" className={styles.contact}>
      <div ref={containerRef} className={styles.contactContainer}>
        <h2 className={styles.sectionTitle}>Let's Work Together</h2>
        <p className={styles.contactDescription}>
          Have a project in mind? I'd love to hear about it. Let's create something amazing together.
        </p>
        <a href="mailto:hello@johndoe.com" className={styles.contactButton}>
          Get In Touch
        </a>
        <p className={styles.email}>
          Or email me at <a href="mailto:hello@johndoe.com">hello@johndoe.com</a>
        </p>
      </div>
    </section>
  )
}
