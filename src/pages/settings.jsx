import { useState } from "react";
import {
  User,
  Save,
  RotateCcw,
  Info,
  BookOpen,
  Bookmark
} from "lucide-react";

function readSavedData(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function Settings() {
  const [profile, setProfile] = useState(() =>
    readSavedData("preppulse-profile", {
      name: "",
      email: ""
    })
  );

  const [reviewed, setReviewed] = useState(() =>
    readSavedData("preppulse-reviewed", [])
  );

  const bookmarks = readSavedData("preppulse-bookmarks", []);

  const [message, setMessage] = useState("");

  function saveProfile(e) {
    e.preventDefault();

    localStorage.setItem(
      "preppulse-profile",
      JSON.stringify(profile)
    );

    setMessage("Profile saved successfully!");
  }

  function resetProgress() {
    const confirmed = window.confirm(
      "Are you sure you want to reset your preparation progress?"
    );

    if (!confirmed) return;

    localStorage.setItem("preppulse-reviewed", "[]");
    setReviewed([]);
    setMessage("Preparation progress reset successfully!");
  }

  const inputStyle = {
    width: "100%",
    padding: "12px",
    marginTop: "8px",
    marginBottom: "18px",
    borderRadius: "10px",
    border: "1px solid #c4b5fd",
    boxSizing: "border-box",
    fontSize: "15px"
  };

  return (
    <div className="dashboard">
      <h2>Settings ⚙️</h2>
      <p>Manage your profile and preparation preferences.</p>

      {message && (
        <div
          role="status"
          style={{
            background: "#dcfce7",
            color: "#15803d",
            padding: "15px",
            borderRadius: "12px",
            margin: "20px 0"
          }}
        >
          {message}
        </div>
      )}

      {/* Profile Information */}

      <div className="stat-card" style={{ marginTop: "25px" }}>
        <User size={28} color="#8b5cf6" />

        <h3>Profile Information</h3>

        <form onSubmit={saveProfile}>

          <label htmlFor="profile-name">Full Name</label>

          <input
            id="profile-name"
            type="text"
            placeholder="Enter your name"
            value={profile.name}
            onChange={(e) =>
              setProfile({
                ...profile,
                name: e.target.value
              })
            }
            style={inputStyle}
            required
          />

          <label htmlFor="profile-email">Email Address</label>

          <input
            id="profile-email"
            type="email"
            placeholder="Enter your email"
            value={profile.email}
            onChange={(e) =>
              setProfile({
                ...profile,
                email: e.target.value
              })
            }
            style={inputStyle}
            required
          />

          <button type="submit">
            <Save size={16} /> Save Profile
          </button>

        </form>
      </div>

      {/* Preparation Statistics */}

      <div className="stat-card" style={{ marginTop: "25px" }}>
        <h3>Preparation Statistics</h3>

        <p>
          <BookOpen size={18} color="#16a34a" />
          {" "}Reviewed Questions: {reviewed.length}
        </p>

        <p>
          <Bookmark size={18} color="#8b5cf6" />
          {" "}Bookmarked Questions: {bookmarks.length}
        </p>
      </div>

      {/* Reset Progress */}

      <div className="stat-card" style={{ marginTop: "25px" }}>
        <RotateCcw size={28} color="#dc2626" />

        <h3>Reset Preparation Progress</h3>

        <p>
          Clear your reviewed questions and start fresh.
          Your bookmarks will remain saved.
        </p>

        <button
          onClick={resetProgress}
          style={{
            background: "#dc2626",
            color: "#ffffff",
            marginTop: "15px"
          }}
        >
          Reset Progress
        </button>
      </div>

      {/* About Application */}

      <div className="stat-card" style={{ marginTop: "25px" }}>
        <Info size={28} color="#8b5cf6" />

        <h3>About PrepPulse</h3>

        <p>Smart Interview Preparation Platform</p>

        <p>Version: 1.0.0</p>

        <p>Built with React, JavaScript, CSS and Lucide React.</p>

        <p>
          Designed to help students and job seekers
          prepare for technical interviews.
        </p>
      </div>

    </div>
  );
}

export default Settings;