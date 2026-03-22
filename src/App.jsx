import styles from "./App.module.css";
import {About } from "./components/About/About";
import { Hero } from "./components/Hero/Hero";
import { Navbar } from "./components/Navbar/Navbar";
import { Projects } from "./components/Projects/Projects";
import { Experience } from "./components/Experience/Experience";
import { Contact } from "./components/Contact/Contact";
import { Education } from "./components/Education/Education";
import { Recommendations } from "./components/Recommendations/Recommendations";
import { Stats } from "./components/Stats/Stats";
import { ThemeProvider } from "./context/ThemeContext";



function App() { 
  return (
    <ThemeProvider>
      <div className={styles.App}>
        <Navbar/>
        <Hero/>
        <About/>
        <Experience/>
        <Stats/>
        <Projects/>
        <Recommendations/>
        <Education/>
        <Contact/>
      </div>
    </ThemeProvider>
  );
  
}

export default App;
