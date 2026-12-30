import { motion } from "framer-motion";

function About() {
  return (
    <section id="about" className="about">

      <div className="about-container">

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <h2 className="section-title">
            About Me
          </h2>

          <p className="about-text">
            Hello! I'm <strong>Anish Kumar</strong>,
            an Integrated B.Tech & M.Tech student in
            Computer Science and Engineering at
            Central University of Jharkhand.

            I am passionate about building
            modern web applications using the
            MERN Stack and exploring Artificial
            Intelligence and Machine Learning.

            I have completed internships in
            Web Development and Machine Learning,
            where I worked on real-world projects
            and gained practical industry experience.
          </p>

          <p className="about-text">
            I enjoy solving problems,
            learning new technologies,
            and developing scalable software
            solutions that create real impact.
          </p>

          <div className="about-cards">

            <div className="about-card">
              <h3>🎓 Education</h3>
              <p>
                Integrated B.Tech & M.Tech
                (CSE)
              </p>
            </div>

            <div className="about-card">
              <h3>📊 CGPA</h3>
              <p>8.55</p>
            </div>

            <div className="about-card">
              <h3>💼 Internships</h3>
              <p>4 Completed</p>
            </div>

            <div className="about-card">
              <h3>🏆 Achievement</h3>
              <p>Hackathon Runner-Up</p>
            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default About;