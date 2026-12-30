import { motion } from "framer-motion";
import {
  FaGithub,
  FaCode,
} from "react-icons/fa";

function CodingProfiles() {
  const profiles = [
    {
      name: "GitHub",
      icon: <FaGithub />,
      link: "https://github.com/Anish70509498",
      description:
        "Projects, Open Source Contributions and MERN Stack Development.",
    },

    {
      name: "LeetCode",
      icon: <FaCode />,
      link: "https://leetcode.com/",
      description:
        "Data Structures, Algorithms and Problem Solving.",
    },

    {
      name: "GeeksforGeeks",
      icon: <FaCode />,
      link: "https://www.geeksforgeeks.org/",
      description:
        "Coding Practice and Technical Learning.",
    },

    {
      name: "Codeforces",
      icon: <FaCode />,
      link: "https://codeforces.com/",
      description:
        "Competitive Programming and Contests.",
    },
  ];

  return (
    <section
      id="coding-profiles"
      className="coding-section"
    >
      <div className="coding-container">

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >

          <h2 className="section-title">
            Coding Profiles
          </h2>

          <p className="coding-subtitle">
            Platforms where I practice coding,
            solve problems and build projects.
          </p>

          <div className="coding-grid">

            {profiles.map((profile, index) => (
              <motion.div
                key={index}
                className="coding-card"
                initial={{ y: 50 }}
                whileInView={{ y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >

                <div className="coding-icon">
                  {profile.icon}
                </div>

                <h3>{profile.name}</h3>

                <p>{profile.description}</p>

                <a
                  href={profile.link}
                  target="_blank"
                  rel="noreferrer"
                  className="profile-btn"
                >
                  Visit Profile
                </a>

              </motion.div>
            ))}

          </div>

        </motion.div>

      </div>
    </section>
  );
}

export default CodingProfiles;