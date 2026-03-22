// src/components/Education/Education.jsx
import React from "react";
import styles from "./Education.module.css";
import { getImageUrl } from "../../utils";

export const Education = () => {
  return (
    <section className={styles.container} id="education">
      <h2 className={styles.title}>Education & Certification</h2>

      <div className={styles.timeline}>
        <div className={styles.item}>
          <div className={styles.dot}></div>
          <img
            src={getImageUrl("puea.png")}
            alt="PUEA Logo"
            className={styles.icon}
          />
          <div className={styles.content}>
            <h3>BSc. Computer Science</h3>
            <p className={styles.school}>Presbyterian University of East Africa</p>
            <span className={styles.date}>2021 - 2024</span>
             <p className={styles.grade}>Second Class Upper Division Honors <p>Cummulative Average Score: 64.54 : B</p></p>
          </div>
        </div>

        <div className={styles.item}>
          <div className={styles.dot}></div>
          <img
            src={getImageUrl("stpeters.png")}
            alt="St Peter's Logo"
            className={styles.icon}
          />
          <div className={styles.content}>
            <h3>Kenya Certificate of Secondary Education</h3>
            <p className={styles.school}>St. Peter's Mumias Boys High School</p>
            <span className={styles.date}>2017 - 2020</span>
             <p className={styles.grade}> Mean Grade: B</p>
          </div>
        </div>

        <div className={styles.item}>
          <div className={styles.dot}></div>
          <img
            src={getImageUrl("cda.png")}
            alt="Google Cloud Logo"
            className={styles.icon}
          />
          <div className={styles.content}>
            <h3>Google Cloud Data Analytics Certificate</h3>
            <p className={styles.school}>Issued by Google Cloud</p>
            <span className={styles.date}>2024</span>
          </div>
        </div>

         <div className={styles.item}>
          <div className={styles.dot}></div>
          <img
            src={getImageUrl("kaggledc.png")}
            alt="Kaggle data cleaning logo"
            className={styles.icon}
          />
          <div className={styles.content}>
            <h3>Kaggle Data Cleaning Certificate</h3>
            <p className={styles.school}>Issued by Kaggle</p>
            <span className={styles.date}>2024</span>
          </div>
        </div>
      </div>
    </section>
  );
};
