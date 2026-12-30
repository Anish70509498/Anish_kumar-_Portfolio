import { motion } from "framer-motion";

function Experience() {
  const experiences = [
    {
      role: "Web Development Intern",
      company: "ApexPlanet Software Pvt. Ltd.",
      duration: "May 2025 - July 2025",
      points: [
        "Developed responsive web pages using HTML, CSS and JavaScript.",
        "Worked on frontend development projects and assignments.",
        "Improved UI design and client-side scripting skills.",
        "Built modern and responsive web interfaces."
      ]
    },
    {
      role: "Machine Learning Intern",
      company: "IIT Patna",
      duration: "May 2025 - June 2025",
      points: [
        "Worked on Machine Learning applications.",
        "Applied ML techniques in Network Security.",
        "Worked on Seating Arrangement Optimization.",
        "Gained experience in research-oriented problem solving."
      ]
    }
  ];

  return (
    <section id="experience" className="experience">

      <div className="experience-container">

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >

          <h2 className="section-title">
            Experience
          </h2>

          <p className="experience-subtitle">
            Internships and practical industry experience.
          </p>

          <div className="experience-grid">

            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                className="experience-card"
                initial={{ y: 50 }}
                whileInView={{ y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >

                <h3>{exp.role}</h3>

                <h4>{exp.company}</h4>

                <span className="duration">
                  {exp.duration}
                </span>

                <ul>
                  {exp.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>

              </motion.div>
            ))}

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default Experience;