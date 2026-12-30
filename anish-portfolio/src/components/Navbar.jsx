import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "#home" },
    { name: "About", path: "#about" },
    { name: "Education", path: "#education" },
    { name: "Skills", path: "#skills" },
    { name: "Experience", path: "#experience" },
    { name: "Projects", path: "#projects" },
    { name: "Achievements", path: "#achievements" },
    { name: "Certificates", path: "#certifications" },
    { name: "GitHub", path: "#github" },
    { name: "Contact", path: "#contact" },
  ];

  return (
    <nav className="navbar">
      <div className="nav-container">
        
        {/* Logo */}
        <a href="#home" className="logo">
          Anish Kumar
        </a>

        {/* Desktop Menu */}
        <ul className="desktop-menu">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a href={link.path}>{link.name}</a>
            </li>
          ))}
        </ul>

        {/* Mobile Icon */}
        <div
          className="mobile-icon"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="mobile-menu">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.path}
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}

export default Navbar;