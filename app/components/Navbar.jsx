"use client"

import styles from "./Navbar.module.css"

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.navContainer}>
        <a href="#" className={styles.logo}>
          JD
        </a>
        <ul className={styles.navLinks}>
          <li>
            <a href="#hero">Home</a>
          </li>
          <li>
            <a href="#projects">Projects</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
          <li>
            <a href="#contact" className={styles.contactButton}>
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
}
