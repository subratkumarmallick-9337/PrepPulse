import { useState, useEffect } from "react";
import { questions } from "../data/questions";

function MockInterview() {
  const [time, setTime] = useState(30 * 60);
  const [started, setStarted] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answer, setAnswer] = useState("");
const [submittedAnswers, setSubmittedAnswers] = useState([]);

const interviewQuestions = questions
  .filter(
    (item) =>
      selectedCategory === "All" ||
      item.category === selectedCategory
  )
  .slice(0, 10);

  useEffect(() => {
    if (!started || time === 0) return;

    const timer = setInterval(() => {
      setTime((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [started, time]);

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

 const resetTimer = () => {
  setStarted(false);
  setTime(30 * 60);
  setCurrentQuestion(0);
  setAnswer("");
  setSubmittedAnswers([]);
};

  return (
    <div className="dashboard">
      <h2>Mock Interview 🎯</h2>
      <p>Practice your interview skills.</p>

      <div className="stat-card">
        <div style={{ marginBottom: "25px" }}>
  <h3>Select Interview Category</h3>

  <select
    value={selectedCategory}
    onChange={(e) => setSelectedCategory(e.target.value)}
    disabled={started || time < 30 * 60}
    style={{
      width: "100%",
      padding: "12px",
      borderRadius: "10px",
      border: "1px solid #c4b5fd",
      fontSize: "15px",
      background: "#f5f3ff",
      color: "#171717"
    }}
  >
    <option value="All">All Categories</option>
    <option value="HTML">HTML</option>
    <option value="CSS">CSS</option>
    <option value="JavaScript">JavaScript</option>
    <option value="React">React</option>
  </select>
</div>
        <h3>Interview Timer</h3>

       <h1 style={{ fontSize: "45px", margin: "25px 0" }}>
          {String(minutes).padStart(2, "0")}:
          {String(seconds).padStart(2, "0")}
        </h1>

        <button
  onClick={() => setStarted(!started)}
  disabled={time === 0}
>
          {started
  ? "Pause Interview"
  : time === 30 * 60
  ? "Start Interview"
  : time === 0
  ? "Interview Completed"
  : "Resume Interview"}
        </button>

        <button onClick={resetTimer} style={{ marginLeft: "10px" }}>
          Reset
        </button>
        {started && interviewQuestions[currentQuestion] && (
  <div
    style={{
      marginTop: "25px",
      padding: "20px",
      background: "#f5f3ff",
      border: "1px solid #ddd6fe",
      borderRadius: "15px"
    }}
  >
    <p style={{ color: "#7c3aed", fontWeight: "bold" }}>
      Question {currentQuestion + 1} of {interviewQuestions.length}
    </p>

    <h3 style={{ marginTop: "15px" }}>
      {interviewQuestions[currentQuestion].question}
    </h3>
    <textarea
  placeholder="Type your answer here..."
  value={answer}
  onChange={(e) => setAnswer(e.target.value)}
  style={{
    width: "100%",
    minHeight: "150px",
    padding: "15px",
    marginTop: "15px",
    borderRadius: "12px",
    border: "1px solid #c4b5fd",
    fontSize: "15px",
    resize: "vertical",
    background: "#ffffff",
    color: "#171717"
  }}
/>

<button
  disabled={!answer.trim()}
  onClick={() => {
    setSubmittedAnswers((prev) => [
      ...prev,
      {
        question: interviewQuestions[currentQuestion].question,
        answer: answer
      }
    ]);

    setAnswer("");

    if (currentQuestion < interviewQuestions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      setStarted(false);
      setTime(0);
    }
  }}
  style={{
    marginTop: "15px",
    opacity: answer.trim() ? 1 : 0.5,
    cursor: answer.trim() ? "pointer" : "not-allowed"
  }}
>
  {currentQuestion === interviewQuestions.length - 1
    ? "Finish Interview"
    : "Next Question"}
</button>
  </div>
)}

       {time === 0 && (
  <div
    style={{
      marginTop: "25px",
      padding: "25px",
      background: "#ede9fe",
      border: "1px solid #c4b5fd",
      borderRadius: "15px"
    }}
  >
    <h2>Interview Completed! 🎉</h2>

    <p>Category: {selectedCategory}</p>

    <p>Total Questions: {interviewQuestions.length}</p>

    <p>Answered: {submittedAnswers.length}</p>

    <p>
      Unanswered: {interviewQuestions.length - submittedAnswers.length}
    </p>

    <h3 style={{ color: "#7c3aed", marginTop: "20px" }}>
      Completion Rate:{" "}
      {Math.round(
        (submittedAnswers.length / interviewQuestions.length) * 100
      )}%
    </h3>

    <button
      onClick={resetTimer}
      style={{ marginTop: "20px" }}
    >
      Start New Interview
    </button>
  </div>
)}
      </div>
    </div>
  );
}

export default MockInterview;