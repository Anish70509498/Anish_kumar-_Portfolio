import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaLinkedin, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="contact">

      <div className="contact-container">

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >

          <h2 className="section-title">
            Contact Me
          </h2>

          <p className="contact-subtitle">
            Feel free to connect with me for internships,
            projects, collaborations, or opportunities.
          </p>

          <div className="contact-grid">

            {/* Contact Info */}

            <div className="contact-info">

              <div className="info-card">
                <FaEnvelope className="contact-icon" />
                <div>
                  <h3>Email</h3>
                  <p>
                    anishkumarhjp844124@gmail.com
                  </p>
                </div>
              </div>

              <div className="info-card">
                <FaPhone className="contact-icon" />
                <div>
                  <h3>Phone</h3>
                  <p>
                    +91 7050949851
                  </p>
                </div>
              </div>

              <div className="info-card">
                <FaLinkedin className="contact-icon" />
                <div>
                  <h3>LinkedIn</h3>
                  <a
                    href="https://www.linkedin.com/in/anish-kumar-968bb22a9"
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Profile
                  </a>
                </div>
              </div>

              <div className="info-card">
                <FaMapMarkerAlt className="contact-icon" />
                <div>
                  <h3>Location</h3>
                  <p>
                    Hajipur, Bihar, India
                  </p>
                </div>
              </div>

            </div>


          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default Contact;