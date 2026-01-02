// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import './About.css';
import theme_pattern from "../../assets/theme_pattern.svg";

export const About = () => {
  // Animation Variants
  const containerVars = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVars = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } }
  };

  const skills = [
    { name: "HTML & CSS", width: "90%" },
    { name: "JavaScript", width: "85%" },
    { name: "React", width: "80%" },
    { name: "Node.js", width: "60%" },
    { name: "Git & GitHub", width: "75%" },
    { name: "Vite", width: "70%" },
    { name: "Jest (Unit Testing)", width: "50%" },
    { name: "Django Basics", width: "40%" }
  ];

  return (
    <motion.div 
      id='about' 
      className='about'
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVars}
    >
      {/* Section Title */}
      <motion.div className="about-title" variants={itemVars}>
        <h1>About Me</h1>
        <img src={theme_pattern} alt="pattern" />
      </motion.div>

      {/* Main Content */}
      <div className='about-sections'>
        {/* Bio */}
        <motion.div className='about-right' variants={itemVars}>
          <p>
            I am an experienced front-end developer with a strong foundation in <b>React</b> and <b>JavaScript</b>.
            I have a passion for creating responsive and user-friendly web applications that leave a lasting impression.
          </p>
          <p>
            My approach blends technical precision with creative flair. I enjoy solving complex problems, 
            contributing to open-source projects, and staying at the forefront of industry trends.
          </p>
        </motion.div>

        {/* Skills */}
        <motion.div className='about-skills' variants={containerVars}>
          {skills.map((skill, index) => (
            <motion.div key={index} className='about-skill' variants={itemVars}>
              <p>{skill.name}</p>
              <div className="skill-bar-container">
                <motion.hr 
                  initial={{ width: 0 }}
                  whileInView={{ width: skill.width }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Achievements */}
      <motion.div className='about-achivments' variants={itemVars}>
        <div className='about-achivment'>
          <h2>5+</h2>
          <p>Years of Experience</p>
        </div>
        <div className="achivment-divider" />
        <div className='about-achivment'>
          <h2>40+</h2>
          <p>Completed Projects</p>
        </div>
        <div className="achivment-divider" />
        <div className='about-achivment'>
          <h2>+15</h2>
          <p>Happy Clients</p>
        </div>
      </motion.div>
    </motion.div>
  );
};