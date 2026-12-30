import { motion } from "framer-motion";

function Achievements() {
  const achievements = [
    {
      title: "Runner-Up - HackQubit Hackathon",
      icon: "🥈",
      description:
        "Secured Runner-Up position in HackQubit Hackathon by developing an innovative technology solution and collaborating effectively with the team.",
      certificate: "hackathon.pdf",                                               
    },
    {
      title: "Winner - Inter College Cricket Tournament",
      icon: "🏆",
      description:
        "Won the Inter College Cricket Tournament and demonstrated leadership, teamwork, and sportsmanship.",
      certificate: "Achievement.pdf",
    },
  ];

  return (
    <section id="achievements" className="achievements">

      <div className="achievements-container">

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >

          <h2 className="section-title">
            Achievements
          </h2>

          <p className="achievement-subtitle">
            Recognition and accomplishments throughout
            my academic and extracurricular journey.
          </p>

          <div className="achievement-grid">

            {achievements.map((item, index) => (
              <motion.div
                key={index}
                className="achievement-card"
                initial={{ y: 50 }}
                whileInView={{ y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >

                <div className="achievement-icon">
                  {item.icon}
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <a
                  href={item.certificate}
                  target="_blank"
                  rel="noreferrer"
                  className="certificate-btn"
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

export default Achievements;