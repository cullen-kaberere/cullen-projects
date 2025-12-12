"use client"

import { useEffect, useRef } from "react"
import styles from "./Toolkit.module.css"

export default function Toolkit() {
  const titleRef = useRef(null)
  const techRef = useRef(null)
  const servicesRef = useRef(null)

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
    ;[titleRef, techRef, servicesRef].forEach((ref) => {
      if (ref.current) {
        observer.observe(ref.current)
      }
    })

    return () => observer.disconnect()
  }, [])

  const techStack = [
    { name: "React", icon: "⚛️" },
    { name: "Next.js", icon: "▲" },
    { name: "TypeScript", icon: "📘" },
    { name: "Node.js", icon: "🟢" },
    { name: "Tailwind", icon: "🎨" },
    { name: "PostgreSQL", icon: "🐘" },
    { name: "MongoDB", icon: "🍃" },
    { name: "Docker", icon: "🐳" },
  ]

  const services = [
    {
      icon: "💻",
      title: "Web Development",
      description: "Building responsive, performant web applications with modern frameworks",
    },
    {
      icon: "📱",
      title: "Mobile Development",
      description: "Creating cross-platform mobile experiences with React Native",
    },
    {
      icon: "🎨",
      title: "UI/UX Design",
      description: "Crafting intuitive, beautiful interfaces that users love",
    },
    {
      icon: "⚡",
      title: "Performance Optimization",
      description: "Ensuring blazing-fast load times and smooth interactions",
    },
  ]

  return (
    <section id="toolkit" className={styles.toolkit}>
      <div className={styles.toolkitContainer}>
        <h2 ref={titleRef} className={styles.sectionTitle}>
          Engineering Toolkit
        </h2>

        <div className={styles.toolkitContent}>
          <div ref={techRef} className={styles.techStack}>
            <h3 className={styles.subsectionTitle}>Tech Stack</h3>
            <div className={styles.techGrid}>
              {techStack.map((tech, index) => (
                <div key={index} className={styles.techIcon}>
                  <span>{tech.icon}</span>
                  <span className={styles.techName}>{tech.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div ref={servicesRef} className={styles.services}>
            <h3 className={styles.subsectionTitle}>Services</h3>
            <div className={styles.servicesList}>
              {services.map((service, index) => (
                <div key={index} className={styles.serviceItem}>
                  <div className={styles.serviceIcon}>{service.icon}</div>
                  <div className={styles.serviceContent}>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
