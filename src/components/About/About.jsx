
import styles from "./About.module.css";
import { getImageUrl } from "../../utils";

export const About = () => {
  return (
    <section className={styles.container} id="about">
      <h2 className={styles.title}>My Services on Jobs</h2>
      <div className={styles.content}>
        <img
          src={getImageUrl('aboutImage.png')}
          alt="Me sitting with a laptop"
          className={styles.aboutImage}
        />
        <ul className={styles.aboutItems}>
          <li className={styles.aboutItem}>
            <img src={getImageUrl("serverIcon.png")} alt="Cursor icon" />
            <div className={styles.aboutItemText}>
              <h3>Full stack Developer</h3>
              <p>
                I'm a frontend and back end developer with experience in building responsive
                and optimized websites using various mentioned languages.I develop fast and optimised back-end systems and APIs
              </p>
            </div>
          </li>
          <li className={styles.aboutItem}>
            <img src={getImageUrl("aii.png")} alt="ai icon" />
            <div className={styles.aboutItemText}>
              <h3>Data Scientist/Analyst/ AI Engineer</h3>
              <p>
                I have experience in Data Analytics, ETL processes, creating dashboards and reports, creating data pipelines<p>
                  I focus on Artificial Intelligence and Machine Learning as an AI Engineer </p> 
              </p>
            </div>
          </li>
          <li className={styles.aboutItem}>
            <img src={getImageUrl("uiux.png")} alt="UI icon" />
            <div className={styles.aboutItemText}>
              <h3>UI/UX Designer</h3>
              <p>
                As a UI/UX Designer, my mission is to bridge the gap between users and technology by crafting designs that are not only visually compelling but also functional and accessible.<p></p> I am passionate about creating products that provide meaningful experiences and drive user engagement.
              </p>
            </div>
          </li>

           <li className={styles.aboutItem}>
            <img 
            src={getImageUrl("itsupport.png")} 
            alt="IT Support icon" 
            />
            <div className={styles.aboutItemText}>
              <h3>IT Support Specialist</h3>
              <p>    
                As an IT Technical Support Specialist, my mission is to empower users by providing reliable technical support and fostering a positive technology experience. <p></p>I am passionate about problem-solving and committed to ensuring that all users can leverage technology effectively in their daily tasks. 
              </p>
            </div>
          </li>

        </ul>
      </div>
    </section>
  );
};
