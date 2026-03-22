
import { useEffect, useState } from "react";
import styles from "./Hero.module.css";
import heroImage from '../../assets/mypicc.jpg';

export const Hero = () => {
    const roles = [
        "A Data Analyst & BI Developer",
        "A Full stack Software Engineer",
        "A Java, Node.js, Python Developer",
        "A Data Scientist, AI & ML Enthusiast",
        "An IT Consultant and Support Specialist"
    ];

    const [RoleIndex, setCurrentRoleIndex] = useState(0);
    const [displayedText, setDisplayedText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [charIndex, setCharIndex] = useState(0);

    useEffect(() => {
      const currentRoleIndex = roles[RoleIndex];
      let typingSpeed = isDeleting ? 60 : 120;

      const handleTyping = () => {
        if (!isDeleting) {
          setDisplayedText(currentRoleIndex.slice(0, charIndex + 1));
          setCharIndex(charIndex + 1);

          if (charIndex + 1 === currentRoleIndex.length) {
            setTimeout(() => setIsDeleting(true), 1000);
          }
        } else {
          setDisplayedText(currentRoleIndex.slice(0, charIndex - 1));
          setCharIndex(charIndex - 1);

          if (charIndex - 1 === 0) {
            setIsDeleting(false);
            setCurrentRoleIndex((RoleIndex + 1) % roles.length);
          }
        }
      };

      const timer = setTimeout(handleTyping, typingSpeed);

      return () => clearTimeout(timer);
    }, [charIndex, isDeleting, RoleIndex, roles]);

  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Mr Akedi is<span className={styles.blink}>{displayedText}</span> </h1>
        <p className={styles.description}>
                 
       <p> I specialize in extracting insights from data and developing ML models to solve real-world problems.
        My expertise spans across Software Development, Data Analytics, artificial intelligence and machine learning—with a strong emphasis on building innovative and functional solutions solving world Problems.
        </p>
        <p className ={styles.description}>
           I have 2+ years hands-on experience in developing fullstack software projects. As a data scientist data reports dashboards,ML Models like The Movie recommendation model leveraging modern programming languages and frameworks including Python, Java, JavaScript, Node.js, React and more mentioned below
        
        </p>
        I bring a collaborative and innovative mindset ready to learn, A desire to solve meaningful problems using Data.
         
        </p>
        <a href="mailto:sonnyakedi@gmail.com" className={styles.contactBtn}>
          Contact Me
        </a>
      </div>

      <div className={styles.imageContainer}>
        <a href="/cv.pdf" download className={styles.downloadBtn}>
          📥 Download CV
        </a>
        <img
          src={heroImage}
          alt="Hero image of me"
          className={styles.heroImg}
        />
      </div>
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};
