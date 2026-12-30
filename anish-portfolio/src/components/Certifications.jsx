import { motion } from "framer-motion";

function Certifications() {
  const certificates = [
    {
      title: "Full Stack Developer Certification",
      issuer: "Professional Training Program",
      file: "/fullstack.pdf",
    },
    {
      title: "Frontend Development Workshop",
      issuer: "Workshop Program",
      file: "/frontend-workshop.pdf",
    },
    {
      title: "Web Development Internship",
      issuer: "ApexPlanet Software Pvt. Ltd.",
      file: "/apexplanet.pdf",
    },
    {
      title: "Machine Learning Internship",
      issuer: "IIT Patna",
      file: "/iit-patna.pdf",
    },
  ];

  return (
    <section id="certifications" className="certifications">
      <div className="certifications-container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">
            Certifications
          </h2>

          <p className="cert-subtitle">
            Certifications, workshops and internship
            achievements collected throughout my journey.
          </p>

          <div className="certificate-grid">
            {certificates.map((cert, index) => (
              <motion.div
                key={index}
                className="certificate-card"
                initial={{ y: 50 }}
                whileInView={{ y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <h3>{cert.title}</h3>

                <p>{cert.issuer}</p>

                <a
                  href={cert.file}
                  target="_blank"
                  rel="noreferrer"
                  className="view-btn"
                >
                  View Certificate
                </a>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Certifications;