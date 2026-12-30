import GitHubCalendar from "react-github-calendar";
import { motion } from "framer-motion";

function GithubSection() {
  return (
    <section id="github" className="github-section">

      <div className="github-container">

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >

          <h2 className="section-title">
            GitHub Activity
          </h2>

          <p className="github-subtitle">
            My coding contributions and development journey.
          </p>

          <div className="github-card">

            <h3>
              GitHub Profile
            </h3>

            <a
              href="https://github.com/Anish70509498"
              target="_blank"
              rel="noreferrer"
              className="github-link"
            >
              github.com/Anish70509498
            </a>

            <div className="calendar-wrapper">

              <GitHubCalendar
                username="Anish70509498"
                blockSize={15}
                blockMargin={5}
                fontSize={14}
              />

            </div>

          </div>

          <div className="github-stats">

            <div className="stat-card">
              <h3>Projects</h3>
              <p>Web Development</p>
            </div>

            <div className="stat-card">
              <h3>Tech Stack</h3>
              <p>MERN + AI/ML</p>
            </div>

            <div className="stat-card">
              <h3>Focus</h3>
              <p>Software Engineering</p>
            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default GithubSection;