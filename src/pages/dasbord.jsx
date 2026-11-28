import {
  BookOpen,
  Target,
  Bookmark,
  TrendingUp,
  Clock
} from "lucide-react";

import { questions } from "../data/questions";

function getSavedData(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function Dashboard() {
  const reviewedQuestions = getSavedData("preppulse-reviewed");
  const bookmarks = getSavedData("preppulse-bookmarks");

  const totalQuestions = questions.length;

  const totalReviewed = questions.filter((item) =>
    reviewedQuestions.includes(item.id)
  ).length;

  const totalBookmarked = questions.filter((item) =>
    bookmarks.includes(item.id)
  ).length;

  const remainingQuestions = totalQuestions - totalReviewed;

  const progressPercentage =
    totalQuestions > 0
      ? Math.round((totalReviewed / totalQuestions) * 100)
      : 0;

  return (
    <div className="dashboard">
      <h2>Welcome to PrepPulse 👋</h2>
      <p>Let's prepare for your dream job!</p>

      <div className="stats-container">

        <div className="stat-card">
          <BookOpen size={28} color="#8b5cf6" />
          <h3>{totalQuestions}</h3>
          <p>Total Questions</p>
        </div>

        <div className="stat-card">
          <Target size={28} color="#16a34a" />
          <h3>{totalReviewed}</h3>
          <p>Questions Reviewed</p>
        </div>

        <div className="stat-card">
          <Bookmark size={28} color="#ec4899" />
          <h3>{totalBookmarked}</h3>
          <p>Bookmarked</p>
        </div>

        <div className="stat-card">
          <Clock size={28} color="#f59e0b" />
          <h3>{remainingQuestions}</h3>
          <p>Remaining Questions</p>
        </div>

        <div className="stat-card">
          <TrendingUp size={28} color="#8b5cf6" />
          <h3>{progressPercentage}%</h3>
          <p>Overall Progress</p>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;