"use client"

import { useEffect, useRef } from "react"
import styles from "./Projects.module.css"

export default function Projects() {
  const titleRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible)
          }
        })
      },
      { threshold: 0.1 },
    )

    if (titleRef.current) {
      observer.observe(titleRef.current)
    }

    cardsRef.current.forEach((card, index) => {
      if (card) {
        setTimeout(() => {
          observer.observe(card)
        }, index * 150)
      }
    })

    return () => observer.disconnect()
  }, [])

  const projects = [
    {
      category: "Web App",
      title: "E-Commerce Platform",
      description: "A modern e-commerce solution with real-time inventory and seamless checkout experience.",
      image: "/modern-ecommerce-interface.png",
      link: "https://github.com",
    },
    {
      category: "Mobile App",
      title: "Fitness Tracker",
      description: "Cross-platform mobile app for tracking workouts and nutrition with social features.",
      image: "/fitness-tracking-mobile-app-design.jpg",
      link: "https://github.com",
    },
    {
      category: "Dashboard",
      title: "Analytics Dashboard",
      description: "Real-time analytics platform with beautiful data visualization and insights.",
      image: "/analytics-dashboard.png",
      link: "https://github.com",
    },
    {
      category: "Portfolio",
      title: "Creative Agency Site",
      description: "Award-winning portfolio website with stunning animations and interactions.",
      image: "/creative-agency-website.png",
      link: "https://github.com",
    },
  ]

  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.projectsContainer}>
        <h2 ref={titleRef} className={styles.sectionTitle}>
          Latest Projects
        </h2>

        <div className={styles.projectGrid}>
          {projects.map((project, index) => (
            <div key={index} ref={(el) => (cardsRef.current[index] = el)} className={styles.projectCard}>
              <img src={project.image || "/placeholder.svg"} alt={project.title} className={styles.projectImage} />
              <div className={styles.projectContent}>
                <span className={styles.categoryTag}>{project.category}</span>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDescription}>{project.description}</p>
                <a href={project.link} className={styles.projectLink}>
                  View on GitHub →
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.viewMore}>
          <a href="#" className={styles.viewMoreLink}>
            View More Projects →
          </a>
        </div>
      </div>
    </section>
  )
}
