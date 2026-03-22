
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
                I'm a full-stack developer with experience in building responsive, fast,
                optimized websites and applications using various programming languages and frameworks including Java, JavaScript, Node.js, React and SQL.
                I also intergrate API's and tools like Docker, Git are effectively used.
              </p>
            </div>
          </li>
          <li className={styles.aboutItem}>
            <img src={getImageUrl("aii.png")} alt="ai icon" />
            <div className={styles.aboutItemText}>
              <h3>Data Scientist/Analyst/ AI Engineer</h3>
              <p>
                I have 1+ years experience in Data Analytics, ETL processes, creating data pipelines, creating dashboards and reports <p>
                  I use Python,SQL and ML libraries such as Scikit-learn, TensorFlow to build and deploy machine learning models.
                  I use various tools and technologies ie Power BI and have knowledge of Big data </p> 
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
                My mission is to empower users by providing reliable technical support and fostering a positive technology experience.
                Hardware and software troubleshooting, network setup and maintenance, user training and system optimization are among my skills.
                 <p></p>I am passionate about problem-solving and committed to ensuring that all users can leverage technology effectively in their daily tasks. 
              </p>
            </div>
          </li>

        </ul>
      </div>
    </section>
  );
};
