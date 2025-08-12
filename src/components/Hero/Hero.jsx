

import styles from "./Hero.module.css";
import heroImage from '../../assets/mypicc.jpg';

export const Hero = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Hi, I'm Moses S.Akedi</h1>
        <p className={styles.description}>
        <p>
          I am a detail-oriented Data Scientist with a background Degree in Computer Science from the Presbyterian University of East Africa. </p>
       <p> I specialize in extracting insights from data and developing machine learning models to solve real-world problems.
        My expertise spans across Data Analytics, artificial intelligence, machine learning, and full-stack development—with a strong emphasis on building innovative and funtional solutions.
        </p>
        <p>
           I have hands-on experience developing AI-powered applications such as chatbots and data dashboards, leveraging modern frontend frameworks like React.js with Vite and languages such as SQL, python 
        I am actively building a portfolio of real-world AI projects to showcase my capabilities, with a keen interest in NLP, predictive analytics, and end-to-end ML system deployment. 
        </p>
        I bring a collaborative mindset, a strong learning ethic, and a desire to solve meaningful problems using Data.
         Reach out if you'd like to learn more!
        </p>
        <a href="mailto:sonnyakedi@gmail.com" className={styles.contactBtn}>
          Contact Me
        </a>
      </div>

      <img
  src={heroImage}
  alt="Hero image of me"
  className={styles.heroImg}
/>
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};
