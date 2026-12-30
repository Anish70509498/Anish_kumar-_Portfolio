import { motion } from "framer-motion";

function Education() {
  return (
    <section id="education" className="education">

      <div className="education-container">

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <h2 className="section-title">
            Education
          </h2>

          <div className="education-card">

            <div className="education-header">
              <h3>
                Integrated B.Tech & M.Tech
              </h3>

              <span>
                2023 - 2027
              </span>
            </div>

            <h4>
              Computer Science & Engineering
            </h4>

            <p>
              Central University of Jharkhand,
              Ranchi
            </p>

            <div className="education-details">

              <div className="detail-box">
                <h4>CGPA</h4>
                <p>8.55</p>
              </div>

              <div className="detail-box">
                <h4>Status</h4>
                <p>4rd Year Student</p>
              </div>

              <div className="detail-box">
                <h4>Focus</h4>
                <p>MERN + AI/ML</p>
              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default Education;