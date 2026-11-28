import { useState, useEffect } from "react";
import { Search, Bookmark } from "lucide-react";
import { questions, difficultyLevels } from "../data/questions";
export { questions, difficultyLevels };
const categories = [
  "All",
  "HTML",
  "CSS",
  "JavaScript",
  "React"
];




function QuestionBank() {
  const [search, setSearch] = useState("");

  const [selectedCategory, setSelectedCategory] =
  useState("All");

const [selectedDifficulty, setSelectedDifficulty] =
  useState("All");
  const [sortOrder, setSortOrder] = useState("default");

const [selectedReviewStatus, setSelectedReviewStatus] =
  useState("All");

const [openQuestion, setOpenQuestion] =
  useState(null);
const [expandedQuestions, setExpandedQuestions] = useState([]);
const [copiedQuestionId, setCopiedQuestionId] = useState(null);
// Pagination State
const [currentPage, setCurrentPage] = useState(1);
const questionsPerPage = 10;

const [randomQuestionId, setRandomQuestionId] = useState(null);
    // Load reviewed questions

const [reviewedQuestions, setReviewedQuestions] =
  useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("preppulse-reviewed") || "[]"
      );

      return Array.isArray(saved) ? saved : [];

    } catch {
      return [];
    }
  });

  // Load saved bookmarks

  const [bookmarks, setBookmarks] = useState(() => {
    try {
      const saved = localStorage.getItem(
        "preppulse-bookmarks"
      );

      const parsed = JSON.parse(saved || "[]");

      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  // Save bookmarks

  useEffect(() => {
    localStorage.setItem(
      "preppulse-bookmarks",
      JSON.stringify(bookmarks)
    );
  }, [bookmarks]);

  // Search, Category and Difficulty Filters
// Reset All Filters
// Practice Progress Calculation

const totalQuestions = questions.length;

const totalReviewed = questions.filter(
  (item) => reviewedQuestions.includes(item.id)
).length;

const remainingQuestions =
  totalQuestions - totalReviewed;

const progressPercentage =
  totalQuestions > 0
    ? Math.round((totalReviewed / totalQuestions) * 100)
    : 0;
    // Reset pagination when filters change

useEffect(() => {
  setCurrentPage(1);
}, [
  search,
  selectedCategory,
  selectedDifficulty,
  selectedReviewStatus,
  sortOrder
]);
    
function resetFilters() {
  setSearch("");
  setSelectedCategory("All");
  setSelectedDifficulty("All");
  setSelectedReviewStatus("All");
  setSortOrder("default");
}
  const filteredQuestions = questions.filter((item) => {

  const matchesSearch =
    item.question.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase());

  const matchesCategory =
    selectedCategory === "All" ||
    item.category === selectedCategory;

  const matchesDifficulty =
    selectedDifficulty === "All" ||
    (difficultyLevels[item.id] || "Easy") === selectedDifficulty;

  const isReviewed = reviewedQuestions.includes(item.id);

  const matchesReviewStatus =
    selectedReviewStatus === "All" ||
    (selectedReviewStatus === "Reviewed" && isReviewed) ||
    (selectedReviewStatus === "Unreviewed" && !isReviewed);

  return (
    matchesSearch &&
    matchesCategory &&
    matchesDifficulty &&
    matchesReviewStatus
  );

});
// Question Sorting Logic
const difficultyRank = {
  Easy: 1,
  Medium: 2,
  Hard: 3
};

const sortedQuestions = [...filteredQuestions].sort((a, b) => {
  const rankA = difficultyRank[difficultyLevels[a.id] || "Easy"];
  const rankB = difficultyRank[difficultyLevels[b.id] || "Easy"];

  if (sortOrder === "easy") {
    return rankA - rankB;
  }

  if (sortOrder === "hard") {
    return rankB - rankA;
  }

  if (sortOrder === "az") {
    return a.question.localeCompare(b.question);
  }

  return 0;
});
// Random Question Generator
// Pagination Logic

const totalPages = Math.max(
  1,
  Math.ceil(sortedQuestions.length / questionsPerPage)
);

const activePage = Math.min(currentPage, totalPages);

const startIndex = (activePage - 1) * questionsPerPage;

const endIndex = startIndex + questionsPerPage;

const paginatedQuestions = sortedQuestions.slice(
  startIndex,
  endIndex
);
// Automatic Scroll to Random Question

useEffect(() => {
  if (randomQuestionId === null) return;

  const questionElement = document.getElementById(
    `question-${randomQuestionId}`
  );

  if (questionElement) {
    questionElement.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }
}, [randomQuestionId, activePage]);
function randomQuestion() {
  if (sortedQuestions.length === 0) return;

  const availableQuestions = sortedQuestions.filter(
    (item) => item.id !== randomQuestionId
  );

  const questionPool =
    availableQuestions.length > 0
      ? availableQuestions
      : sortedQuestions;

  const randomIndex = Math.floor(
    Math.random() * questionPool.length
  );

  const selectedQuestion = questionPool[randomIndex];

  const questionIndex = sortedQuestions.findIndex(
    (item) => item.id === selectedQuestion.id
  );

  const targetPage =
    Math.floor(questionIndex / questionsPerPage) + 1;

  setCurrentPage(targetPage);
  setRandomQuestionId(selectedQuestion.id);
}

  // Show Answer and Review Tracking
  // Expand All Answers
function expandAllAnswers() {
  const visibleIds = filteredQuestions.map(
    (item) => item.id
  );

  setExpandedQuestions(visibleIds);
}

// Collapse All Answers
function collapseAllAnswers() {
  setExpandedQuestions([]);
  setOpenQuestion(null);
}
// Copy Answer Functionality
async function copyAnswer(id, answer) {
  try {
    await navigator.clipboard.writeText(answer);

    setCopiedQuestionId(id);

    setTimeout(() => {
      setCopiedQuestionId((currentId) =>
        currentId === id ? null : currentId
      );
    }, 2000);

  } catch (error) {
    console.error("Copy failed:", error);
    alert("Unable to copy answer. Please try again.");
  }
}

 function toggleAnswer(id) {
  const isExpanded = expandedQuestions.includes(id);

  if (isExpanded) {
    setExpandedQuestions((prev) =>
      prev.filter((questionId) => questionId !== id)
    );
  } else {
    setExpandedQuestions((prev) => [...prev, id]);

    if (!reviewedQuestions.includes(id)) {
      const updatedReviewed = [...reviewedQuestions, id];

      setReviewedQuestions(updatedReviewed);

      localStorage.setItem(
        "preppulse-reviewed",
        JSON.stringify(updatedReviewed)
      );
    }
  }
}
  // Bookmark Functionality

  function toggleBookmark(id) {

    setBookmarks((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );

  }

  return (

    <div className="question-bank">

      {/* Search Bar */}

      <div className="navbar-search">

        <Search size={18} />

        <input
          type="text"
          placeholder="Search interview questions..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      {/* Category Filters */}
      {/* Practice Progress */}

<div className="practice-progress">

  <div className="progress-header">
    <h3>Practice Progress</h3>
    <strong>{progressPercentage}%</strong>
  </div>

  <div
    className="progress-track"
    role="progressbar"
    aria-label="Practice Progress"
    aria-valuenow={progressPercentage}
    aria-valuemin={0}
    aria-valuemax={100}
  >
    <div
      className="progress-fill"
      style={{ width: `${progressPercentage}%` }}
    />
  </div>

  <div className="progress-stats">

    <div>
      <span>Total Questions</span>
      <strong>{totalQuestions}</strong>
    </div>

    <div>
      <span>Reviewed</span>
      <strong>{totalReviewed}</strong>
    </div>

    <div>
      <span>Remaining</span>
      <strong>{remainingQuestions}</strong>
    </div>

  </div>

</div>

      <div className="category-filters">

        {categories.map((category) => (

          <button
            key={category}
            className={
              selectedCategory === category
                ? "category-btn active"
                : "category-btn"
            }
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>

        ))}

      </div>

      {/* Difficulty Filters */}

      <div className="difficulty-filters">

        {["All", "Easy", "Medium", "Hard"].map((level) => (

          <button
            key={level}
            className={
              selectedDifficulty === level
                ? "difficulty-btn active"
                : "difficulty-btn"
            }
            onClick={() => setSelectedDifficulty(level)}
          >
            {level}
          </button>

        ))}

      </div>

      {/* Question List */}
      <div className="review-filters">
  {["All", "Reviewed", "Unreviewed"].map((status) => (
    <button
      key={status}
      className={
        selectedReviewStatus === status
          ? "review-btn active"
          : "review-btn"
      }
      onClick={() => setSelectedReviewStatus(status)}
      aria-pressed={selectedReviewStatus === status}
    >
      {status}
    </button>
  ))}
</div>
{/* Question Sorting Dropdown */}

<div className="question-sort">

  <label htmlFor="sort-order">Sort By:</label>

  <select
    id="sort-order"
    value={sortOrder}
    onChange={(e) => setSortOrder(e.target.value)}
  >
    <option value="default">Default Order</option>
    <option value="easy">Easy to Hard</option>
    <option value="hard">Hard to Easy</option>
    <option value="az">Alphabetical (A-Z)</option>
  </select>

</div>
<div className="question-results">
  <p>
  Showing{" "}
  <strong>
    {filteredQuestions.length === 0 ? 0 : startIndex + 1}
    {" – "}
    {Math.min(endIndex, filteredQuestions.length)}
  </strong>
  {" of "}
  <strong>{filteredQuestions.length}</strong> questions
</p>
  <button
  type="button"
  className="reset-filters-btn"
  onClick={resetFilters}
>
  Reset Filters
</button>

<button
  type="button"
  className="random-question-btn"
  onClick={randomQuestion}
  disabled={filteredQuestions.length === 0}
>
  Random Question
</button>
</div>
{/* Expand and Collapse Answers */}

<div className="answer-controls">

  <button
    type="button"
    className="expand-all-btn"
    onClick={expandAllAnswers}
    disabled={filteredQuestions.length === 0}
  >
    Expand All
  </button>

  <button
    type="button"
    className="collapse-all-btn"
    onClick={collapseAllAnswers}
    disabled={expandedQuestions.length === 0}
  >
    Collapse All
  </button>

</div>

      <div className="question-list">

       {paginatedQuestions.map((item) => (

  <div
  className={
    randomQuestionId === item.id
      ? "question-card random-highlight"
      : "question-card"
  }
  key={item.id}
  id={`question-${item.id}`}
>

            {/* Category and Difficulty Badges */}

            <div className="question-tags">

  <span>{item.category}</span>

  <span
    className={`difficulty-badge ${(
      difficultyLevels[item.id] || "Easy"
    ).toLowerCase()}`}
  >
    {difficultyLevels[item.id] || "Easy"}
  </span>

  {reviewedQuestions.includes(item.id) && (
    <span className="reviewed-badge">
      ✓ Reviewed
    </span>
  )}

</div>
            {/* Bookmark Button */}

            <button
              className="bookmark-btn"
              onClick={() => toggleBookmark(item.id)}
              aria-label={
                bookmarks.includes(item.id)
                  ? "Remove bookmark"
                  : "Add bookmark"
              }
              aria-pressed={bookmarks.includes(item.id)}
            >

              <Bookmark
                size={20}
                color={
                  bookmarks.includes(item.id)
                    ? "#2563eb"
                    : "#64748b"
                }
                fill={
                  bookmarks.includes(item.id)
                    ? "#2563eb"
                    : "none"
                }
              />

            </button>

            {/* Interview Question */}
            {randomQuestionId === item.id && (
  <span className="random-selected-badge">
    Randomly Selected
  </span>
)}

            <h3>{item.question}</h3>

            {/* Show Answer Button */}

<button
  className="answer-btn"
  onClick={() => toggleAnswer(item.id)}
  aria-expanded={expandedQuestions.includes(item.id)}
>
  {expandedQuestions.includes(item.id)
    ? "Hide Answer"
    : "Show Answer"}
</button>

{/* Interview Answer */}

{expandedQuestions.includes(item.id) && (
  <div className="answer-container">

    <div className="answer-header">
      <span>Answer</span>

      <button
        type="button"
        className="copy-answer-btn"
        onClick={() => copyAnswer(item.id, item.answer)}
      >
        {copiedQuestionId === item.id
          ? "✓ Copied!"
          : "Copy Answer"}
      </button>
    </div>

    <p className="question-answer">
      {item.answer}
    </p>

  </div>
)}
          </div>

        ))}
{/* No Results */}

{filteredQuestions.length === 0 && (
  <div className="empty-state">

    <div className="empty-state-icon">
      <Search size={42} />
    </div>

    <h3>No Questions Found</h3>

    <p>
      Try changing your search or filters
      to find more questions.
    </p>

    <button
      type="button"
      className="empty-reset-btn"
      onClick={resetFilters}
    >
      Reset Filters
    </button>

  </div>
)}
      </div>
{/* Pagination Controls */}

{filteredQuestions.length > 0 && (
  <div className="pagination">

    <button
      type="button"
      className="pagination-btn"
      onClick={() => setCurrentPage(activePage - 1)}
      disabled={activePage === 1}
    >
      Previous
    </button>

    {Array.from({ length: totalPages }, (_, index) => (
      <button
        type="button"
        key={index + 1}
        className={
          activePage === index + 1
            ? "pagination-btn active"
            : "pagination-btn"
        }
        onClick={() => setCurrentPage(index + 1)}
        aria-current={
          activePage === index + 1 ? "page" : undefined
        }
      >
        {index + 1}
      </button>
    ))}

    <button
      type="button"
      className="pagination-btn"
      onClick={() => setCurrentPage(activePage + 1)}
      disabled={activePage === totalPages}
    >
      Next
    </button>

  </div>
)}
    </div>

  );
}

export default QuestionBank;