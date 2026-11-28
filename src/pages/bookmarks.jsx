import { useState } from "react";
import { Bookmark } from "lucide-react";
import { questions } from "./Questionbank";

function Bookmarks() {
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("preppulse-bookmarks") || "[]"
      );

      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const [openQuestion, setOpenQuestion] = useState(null);

  const savedQuestions = questions.filter(
    (item) => bookmarks.includes(item.id)
  );

  function toggleAnswer(id) {
    setOpenQuestion(openQuestion === id ? null : id);

    if (openQuestion !== id) {
      let reviewed = [];

      try {
        const saved = JSON.parse(
          localStorage.getItem("preppulse-reviewed") || "[]"
        );

        reviewed = Array.isArray(saved) ? saved : [];
      } catch {
        reviewed = [];
      }

      if (!reviewed.includes(id)) {
        reviewed.push(id);

        localStorage.setItem(
          "preppulse-reviewed",
          JSON.stringify(reviewed)
        );
      }
    }
  }

  function removeBookmark(id) {
    const updated = bookmarks.filter(
      (item) => item !== id
    );

    localStorage.setItem(
      "preppulse-bookmarks",
      JSON.stringify(updated)
    );

    setBookmarks(updated);
  }

  return (
    <div className="question-bank">
      <h2>My Bookmarks</h2>

      <p>Review your saved interview questions.</p>

      <p>{savedQuestions.length} saved questions</p>

      <div className="question-list">
        {savedQuestions.map((item) => (
          <div className="question-card" key={item.id}>

            <span>{item.category}</span>

            <button
              className="bookmark-btn"
              onClick={() => removeBookmark(item.id)}
              aria-label="Remove bookmark"
              aria-pressed={true}
            >
              <Bookmark
                size={20}
                color="#2563eb"
                fill="#2563eb"
              />
            </button>

            <h3>{item.question}</h3>

            <button
              className="answer-btn"
              onClick={() => toggleAnswer(item.id)}
              aria-expanded={openQuestion === item.id}
            >
              {openQuestion === item.id
                ? "Hide Answer"
                : "Show Answer"}
            </button>

            {openQuestion === item.id && (
              <p className="question-answer">
                {item.answer}
              </p>
            )}

          </div>
        ))}

        {savedQuestions.length === 0 && (
          <p>No bookmarked questions yet.</p>
        )}
      </div>
    </div>
  );
}

export default Bookmarks;