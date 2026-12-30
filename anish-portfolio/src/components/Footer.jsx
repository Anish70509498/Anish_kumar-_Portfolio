import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Left Section */}

        <div className="footer-brand">

          <h2>Anish Kumar</h2>

          <p>
            MERN Stack Developer |
            AI/ML Enthusiast
          </p>

          <p>
            Building modern web applications
            and solving real-world problems.
          </p>

        </div>

        {/* Quick Links */}

        <div className="footer-links">

          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>

        </div>

        {/* Social Links */}

        <div className="footer-social">

          <h3>Connect</h3>

          <a
            href="https://github.com/Anish70509498"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub /> GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/anish-kumar-968bb22a9"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin /> LinkedIn
          </a>

          <a
            href="mailto:anishkumarhjp844124@gmail.com"
          >
            <FaEnvelope /> Email
          </a>

        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © 2026 Anish Kumar.
          All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;