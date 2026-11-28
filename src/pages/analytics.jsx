import { questions } from "../data/questions";
import {
  BookOpen,
  Bookmark,
  CheckCircle,
  TrendingUp
} from "lucide-react";

function readSavedData(key) {
  try {
    const data = JSON.parse(
      localStorage.getItem(key) || "[]"
    );

    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function Analytics() {
  const bookmarks = readSavedData("preppulse-bookmarks");
  const reviewed = readSavedData("preppulse-reviewed");

  const totalQuestions = questions.length;

  const savedQuestions = questions.filter(
    (item) => bookmarks.includes(item.id)
  ).length;

  const reviewedQuestions = questions.filter(
    (item) => reviewed.includes(item.id)
  ).length;

  const progress = totalQuestions
    ? Math.round(
        (reviewedQuestions / totalQuestions) * 100
      )
    : 0;

  const categories = [
    ...new Set(questions.map((item) => item.category))
  ];

  const stats = [
    {
      title: "Total Questions",
      value: totalQuestions,
      icon: BookOpen
    },
    {
      title: "Saved Questions",
      value: savedQuestions,
      icon: Bookmark
    },
    {
      title: "Questions Reviewed",
      value: reviewedQuestions,
      icon: CheckCircle
    },
    {
      title: "Preparation Progress",
      value: `${progress}%`,
      icon: TrendingUp
    }
  ];

  return (
    <div className="analytics-page">

      <h2>Preparation Analytics</h2>

      <p>Track your interview preparation progress.</p>

      <div className="analytics-grid">

        {stats.map((item) => (
          <div
            className="analytics-card"
            key={item.title}
          >
            <item.icon size={24} />
            <p>{item.title}</p>
            <h2>{item.value}</h2>
          </div>
        ))}

      </div>

      <div className="category-progress">

        <h3>Category-wise Progress</h3>

        {categories.map((category) => {
          const categoryQuestions = questions.filter(
            (item) => item.category === category
          );

          const completed = categoryQuestions.filter(
            (item) => reviewed.includes(item.id)
          ).length;

          const percentage = Math.round(
            (completed / categoryQuestions.length) * 100
          );

          return (
            <div
              className="progress-item"
              key={category}
            >
              <div className="progress-label">
                <span>{category}</span>
                <span>{percentage}%</span>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}

      </div>

    </div>
  );
}

export default Analytics;