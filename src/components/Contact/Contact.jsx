
import styles from "./Contact.module.css";
import { getImageUrl } from "../../utils";

export const Contact = () => {
  return (
    <footer id="contact" className={styles.container}>
      <div className={styles.text}>
        <h2>Reach Out </h2>
        <p>Feel free to reach out!</p><p>
        For tech discussions, business opportunities, or just to say hello—I’d love to hear from you!
        Lets work together and develop to improve the Tech-world.
     </p>
      </div>
      <ul className={styles.links}>
        <li className={styles.link}>
          <img src={getImageUrl("emailIcon.png")} alt="Email icon" />
          <a href="mailto:sonnyakedi@gmail.com">sonnyakedi@mail.com</a>
        </li>
        <li className={styles.link}>
          <img
            src={getImageUrl("linkedinIcon.png")}
            alt="LinkedIn icon"
          />
          <a href="www.linkedin.com/in/moses-akedi-44a0852ab">Moses Akedi</a>
        </li>
        <li className={styles.link}>
          <img
            src={getImageUrl("mobile.png")}
            alt="Mobile icon"
          />
          <a href="">0795344688</a>
        </li>
        <li className={styles.link}>
          <img src={getImageUrl("githubIcon.png")} alt="Github icon" />
          <a href="https://github.com/2342-2">Sonny Moses</a>
        </li>
      </ul>
    </footer>
  );
};
