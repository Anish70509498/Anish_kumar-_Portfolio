import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section id="home" className="hero">

      <div className="hero-container">

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >

          <h1 className="hero-title">
            Hi, I'm <span>Anish Kumar</span>
          </h1>

          <TypeAnimation
            sequence={[
              "MERN Stack Developer",
              2000,
              "AI/ML Enthusiast",
              2000,
              "Full Stack Developer",
              2000,
              "Hackathon Runner-Up",
              2000,
            ]}
            wrapper="h2"
            speed={50}
            repeat={Infinity}
            className="hero-subtitle"
          />

          <p className="hero-description">
            Integrated B.Tech & M.Tech in Computer Science & Engineering
            from Central University of Jharkhand.
            Passionate about Web Development, AI/ML,
            and building scalable software solutions.
          </p>

          <div className="hero-info">
            <p>🎓 CGPA: 8.55</p>
          
          </div>

          <div className="hero-buttons">

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              Download Resume
            </a>

            <a
              href="https://www.linkedin.com/in/anish-kumar-968bb22a9"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              LinkedIn
            </a>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default Hero;