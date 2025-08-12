
import styles from "./ProjectCard.module.css";
import { getImageUrl } from "../../utils";

export const ProjectCard = ({ project }) => { 
  const {title, imageSrc, description, skills, demo, source, comingSoon } = project;
    
    console.log("Resolved image URL:", getImageUrl(imageSrc));
 return (
    <div className={styles.container}>

      {comingSoon && <span className={styles.badge}>Coming Soon</span>}

      <img
        src={getImageUrl(imageSrc)}
        alt={`Image of ${title}`}
        className={styles.image}
      />
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>

      <ul className={styles.skills}>
        {skills.map((skill, id) => 
          (
            <li key={id} className={styles.skill}>
              {skill}
            </li>
          ))}

      </ul>
        {!comingSoon && (

      <div className={styles.links}>
        <a href={demo} className={styles.link} target="_blank" rel="noreferrer">
          Demo
        </a>
        <a href={source} className={styles.link} target="_blank" rel="noreferrer">
          Source
        </a>
      </div>
      )}
    </div>
  );
};
