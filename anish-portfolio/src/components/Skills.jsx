import { motion } from "framer-motion";

function Skills() {
  const skills = [
    { name: "JavaScript", level: "85%" },
    { name: "Python", level: "80%" },
    { name: "C Language", level: "75%" },
    { name: "React.js", level: "90%" },
    { name: "Node.js", level: "85%" },
    { name: "Express.js", level: "85%" },
    { name: "MongoDB", level: "80%" },
    { name: "Django", level: "70%" },
    { name: "Git & GitHub", level: "85%" },
    { name: "REST API", level: "85%" },
  ];

  return (
    <section id="skills" className="skills">

      <div className="skills-container">

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >

          <h2 className="section-title">
            Technical Skills
          </h2>

          <p className="skills-subtitle">
            Technologies and tools I use to build
            modern web applications.
          </p>

          <div className="skills-grid">

            {skills.map((skill, index) => (
              <div className="skill-card" key={index}>

                <div className="skill-header">
                  <span>{skill.name}</span>
                  <span>{skill.level}</span>
                </div>

                <div className="progress-bar">
                  <div
                    className="progress"
                    style={{ width: skill.level }}
                  ></div>
                </div>

              </div>
            ))}

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default Skills;