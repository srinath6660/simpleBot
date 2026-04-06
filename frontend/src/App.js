import { useState, useEffect, useRef } from "react";
import "./App.css";

const API_BASE = process.env.REACT_APP_API_URL || "";

function App() {
  const [questions, setQuestions] = useState([]);
  const [messages, setMessages] = useState([
    { type: "bot", text: "Hi! I'm here to help. Pick a question below:" },
  ]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    fetch(`${API_BASE}/api/questions`)
      .then((res) => res.json())
      .then(setQuestions)
      .catch(() =>
        setMessages((prev) => [
          ...prev,
          { type: "bot", text: "Could not connect to server." },
        ])
      );
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleQuestion = (id, questionText) => {
    setMessages((prev) => [...prev, { type: "user", text: questionText }]);

    fetch(`${API_BASE}/api/answer/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setMessages((prev) => [...prev, { type: "bot", text: data.answer }]);
      })
      .catch(() => {
        setMessages((prev) => [
          ...prev,
          { type: "bot", text: "Something went wrong. Please try again." },
        ]);
      });
  };

  return (
    <div className="chat-container">
      <div className="chat-header">SimpleBot</div>

      <div className="chat-messages">
        {messages.map((msg, i) => (
          <div key={i} className={`message ${msg.type}`}>
            {msg.text}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-buttons">
        {questions.map((q) => (
          <button
            key={q.id}
            onClick={() => handleQuestion(q.id, q.question)}
            className="question-btn"
          >
            {q.question}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
