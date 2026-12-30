import { useState } from "react";
import { motion } from "framer-motion";

function AIChat() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState(
    "Hi 👋 I'm Anish's AI Assistant. Ask me about skills, projects, internships or contact information."
  );

  const getResponse = () => {
    const q = question.toLowerCase();

    if (
      q.includes("who") ||
      q.includes("about")
    ) {
      setAnswer(
        "Anish Kumar is an Integrated B.Tech & M.Tech Computer Science student at Central University of Jharkhand. He is passionate about MERN Stack Development and AI/ML."
      );
    }

    else if (
      q.includes("skill")
    ) {
      setAnswer(
        "Skills: JavaScript, Python, C, React.js, Node.js, Express.js, MongoDB, Django, Git & GitHub, REST APIs."
      );
    }

    else if (
      q.includes("project")
    ) {
      setAnswer(
        "Projects: SigmaGPT AI Chatbot, Hospital Management Website, Simon Says Game."
      );
    }

    else if (
      q.includes("internship") ||
      q.includes("experience")
    ) {
      setAnswer(
        "Internships: Web Development Intern at ApexPlanet Software Pvt. Ltd. and Machine Learning Intern at IIT Patna."
      );
    }

    else if (
      q.includes("contact") ||
      q.includes("email")
    ) {
      setAnswer(
        "Email: anishkumarhjp844124@gmail.com | Phone: +91 7050949851"
      );
    }

    else {
      setAnswer(
        "I couldn't understand that. Ask about skills, projects, internships or contact details."
      );
    }
  };

  return (
    <section id="ai-chat" className="ai-chat">

      <div className="ai-container">

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >

          <h2 className="section-title">
            AI Portfolio Assistant
          </h2>

          <p className="ai-subtitle">
            Ask anything about Anish Kumar.
          </p>

          <div className="ai-card">

            <div className="chat-answer">
              {answer}
            </div>

            <input
              type="text"
              placeholder="Ask a question..."
              value={question}
              onChange={(e) =>
                setQuestion(e.target.value)
              }
              className="chat-input"
            />

            <button
              className="chat-btn"
              onClick={getResponse}
            >
              Ask
            </button>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default AIChat;