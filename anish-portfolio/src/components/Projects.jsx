import { motion } from "framer-motion";

function Projects() {
  const projects = [
    {
      title: "SigmaGPT - AI Chatbot",
      tech: "React.js, Node.js, Express.js, MongoDB, OpenAI API",
      description:
        "Built an AI-powered chatbot using the MERN Stack with GPT integration for intelligent conversations and chat history management.",
      github: "https://github.com/your-github-link",
      demo: "#",
    },

    {
      title: "Hospital Management Website",
      tech: "React.js, Tailwind CSS, Node.js, MongoDB",
      description:
        "Developed a responsive hospital website with doctor information, services, contact management and modern UI.",
      github: "https://github.com/Anish70509498/DOD-HOSPITAL",
      demo: "#",
    },

    {
      title: "Simon Says Game",
      tech: "HTML, CSS, JavaScript",
      description:
        "Interactive memory game where users repeat increasingly complex sequences. Built using vanilla JavaScript.",
      github: "https://github.com/your-github-link",
      demo: "#",
    },
  ];

  return (
    <section id="projects" className="projects">

      <div className="projects-container">

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >

          <h2 className="section-title">
            Projects
          </h2>

          <p className="projects-subtitle">
            Some of the projects I have built
            using modern technologies.
          </p>

          <div className="projects-grid">

            {projects.map((project, index) => (
              <motion.div
                key={index}
                className="project-card"
                initial={{ y: 50 }}
                whileInView={{ y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >

                <h3>{project.title}</h3>

                <p className="tech-stack">
                  {project.tech}
                </p>

                <p className="project-desc">
                  {project.description}
                </p>

                <div className="project-buttons">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="github-btn"
                  >
                    GitHub
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="demo-btn"
                  >
                    Live Demo
                  </a>

                </div>

              </motion.div>
            ))}

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default Projects;