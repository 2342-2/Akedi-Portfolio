import React, {useState} from "react";

import styles from "./Navbar.module.css";
import { getImageUrl } from "../../utils";
import { useTheme } from "../../context/ThemeContext";

export const Navbar = () => {
    const[menuOpen, setMenuOpen ] = useState(false);
    const { isDark, toggleTheme } = useTheme();

    return (
        <nav className={styles.navbar}>
          <a className={styles.title} href ="/">Akedi Sonny Moses</a>
          <div className={styles.menu}>
            <button 
              className={styles.themeToggle}
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? "☀️" : "🌙"}
            </button>

            <img 
            className={styles.menuBtn} 
            src={
                menuOpen
                    ? getImageUrl("closeIcon.png")
                    : getImageUrl("menuIcon.png")
                } 
                alt ="menu-button"
                onClick={() => setMenuOpen(!menuOpen)}
                />

                <ul
                  className={`${styles.menuItems} ${menuOpen && styles.menuOpen}`}
                     onClick={() => setMenuOpen(false)}
                >
                <li>
                    <a href= "#about">About</a> 
                </li>
                <li>
                    <a href= "#experience">Experience</a>
                </li>
                <li>
                    <a href= "#projects">My Projects</a>
                </li>
                <li>
                    <a href= "#contact">Contact</a>
                </li>
            </ul>
         </div>
       </nav> 
    );  
};