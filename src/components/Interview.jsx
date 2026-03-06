import { useState } from "react";
import questions from "../data/questions";
import "./Interview.css";

function Interview() {
  const [role, setRole] = useState("");
  const [question, setQuestion] = useState(null);

  const generateQuestion = () => {
    const roleQuestions = questions[role.toLowerCase()];

    if (!roleQuestions) {
      alert("No questions available for this role");
      return;
    }

    const random =
      roleQuestions[Math.floor(Math.random() * roleQuestions.length)];

    setQuestion(random);
  };

  return (
    <div className="container">
      <div className="card">

        <h1>💼 AI Interview Practice</h1>
        <p className="subtitle">Practice technical interview questions</p>

        <input
          type="text"
          placeholder="Enter role (react / javascript)"
          onChange={(e) => setRole(e.target.value)}
        />

        <button onClick={generateQuestion}>
          Generate Question
        </button>

        {question && (
          <div className="questionBox">
            <h3>Question</h3>
            <p>{question.question}</p>

            <h3>Answer</h3>
            <p>{question.answer}</p>
          </div>
        )}

      </div>
    </div>
  );
}

export default Interview;