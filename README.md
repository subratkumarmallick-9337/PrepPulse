
# 🚀 PrepPulse – Smart Interview Preparation Platform

![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-Build_Tool-646CFF?logo=vite)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript)
![CSS3](https://img.shields.io/badge/CSS3-Styling-1572B6?logo=css3)
![Status](https://img.shields.io/badge/Development-Completed-success)
![Responsive](https://img.shields.io/badge/Design-Responsive-blue)

## 📖 Project Overview

PrepPulse is a modern, responsive, and interactive interview preparation platform designed to help students, fresh graduates, and aspiring frontend developers prepare for technical interviews.

The platform provides a structured question bank, timed mock interviews, personalized bookmarks, progress tracking, and preparation analytics through a clean and intuitive user interface.

## 🎯 Project Objectives

- Simplify technical interview preparation.
- Provide structured learning resources.
- Help users track their preparation progress.
- Improve interview readiness through timed practice.
- Deliver a seamless desktop and mobile experience.

## ✨ Key Features

### 🏠 Interactive Dashboard

- Dynamic preparation statistics.
- Total interview question count.
- Reviewed questions tracking.
- Bookmarked questions overview.
- Overall preparation progress.

### 📚 Smart Question Bank

- 100 technical interview questions with answers.
- HTML, CSS, JavaScript, and React categories.
- Easy, Medium, and Hard difficulty levels.
- Real-time question search.
- Category and difficulty filters.
- Reviewed and unreviewed question filters.
- Random question selection.
- Question sorting.
- Pagination.
- Expand and collapse answers.
- Copy answer functionality.
- Reset filters.

### 🎯 Mock Interview

- Timed interview practice.
- 30-minute interview timer.
- Start, pause, and reset controls.
- Dedicated interview preparation interface.

### 🔖 Bookmarks

- Save important interview questions.
- Access bookmarked questions from a dedicated page.
- Remove saved questions.
- Persistent bookmark storage.

### 📊 Preparation Analytics

- Real-time preparation statistics when viewing the page.
- Reviewed questions count.
- Overall preparation percentage.
- Category-wise progress tracking.
- Visual progress bars.

### ⚙️ Settings

- Dedicated settings interface.
- Centralized user preferences section.

### 📱 Responsive User Interface

- Desktop and mobile-friendly layout.
- Horizontal navigation on mobile devices.
- Pastel gradient color theme.
- Glassmorphism-inspired cards.
- Interactive buttons and icons.
- Clean and consistent visual design.

### 💾 Persistent Data Storage

- Browser LocalStorage integration.
- Saved bookmarks across page refreshes.
- Persistent question review progress.
- No database required for core frontend features.

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| React.js | Component-based frontend development |
| Vite | Development server and production build |
| JavaScript | Application logic and interactions |
| HTML5 | Web page structure |
| CSS3 | Styling and responsive design |
| Lucide React | Modern user interface icons |
| LocalStorage | Persistent browser data storage |
| Git | Version control |
| GitHub | Source code hosting |

## 📚 Question Bank Overview

| Category | Questions |
|----------|-----------|
| HTML | 25 |
| CSS | 25 |
| JavaScript | 25 |
| React | 25 |
| **Total** | **100** |

## 📂 Project Structure

```text
PrepPulse/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── sidebar.jsx
│   │   └── navbar.jsx
│   ├── data/
│   │   └── questions.js
│   ├── pages/
│   │   ├── dasbord.jsx
│   │   ├── Questionbank.jsx
│   │   ├── mockinterview.jsx
│   │   ├── bookmarks.jsx
│   │   ├── analytics.jsx
│   │   └── settings.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## 🏗️ Application Architecture

```mermaid
flowchart TD
    A[User] --> B[React Application]
    B --> C[Dashboard]
    B --> D[Question Bank]
    B --> E[Mock Interview]
    B --> F[Bookmarks]
    B --> G[Analytics]
    B --> H[Settings]
    D --> I[Question Dataset]
    D --> J[Browser LocalStorage]
    F --> J
    J --> C
    J --> G
```

## 🚀 Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- A modern web browser

### 1. Clone the Repository

```bash
git clone https://github.com/subratkumarmallick-9337/PrepPulse.git
```

### 2. Navigate to the Project Directory

```bash
cd PrepPulse
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal.

Default development URL:

```text
http://localhost:5173
```

## 📦 Production Build

Generate an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

The production-ready files are generated inside the `dist` directory.

## 🌐 Deployment

GitHub Pages deployment URL:

https://subratkumarmallick-9337.github.io/PrepPulse/

**Deployment Status:** Configuration and live website verification in progress.

## 💡 Technical Highlights

- Reusable React components.
- React Hooks for state management.
- Dynamic filtering and sorting.
- Conditional rendering.
- Browser-based data persistence.
- Responsive CSS media queries.
- Dynamic progress calculations.
- Interactive navigation.
- Optimized Vite production build.
- Modular project structure.

## 🎓 Learning Outcomes

Through the development of PrepPulse, I gained practical experience in:

- Building interactive applications using React.
- Managing application state with React Hooks.
- Designing reusable frontend components.
- Implementing search, filtering, and pagination.
- Working with browser LocalStorage.
- Creating responsive user interfaces.
- Building production-ready frontend applications.
- Managing source code using Git and GitHub.

## 🔮 Future Enhancements

- User authentication.
- Backend and database integration.
- Personalized learning recommendations.
- AI-powered mock interview feedback.
- Additional programming language categories.
- Cloud-based progress synchronization.

## ⚠️ Current Limitations

PrepPulse is a frontend-based application. User preparation progress and bookmarks are stored locally in the browser and are not synchronized across devices.

Review progress represents questions reviewed, not verified interview performance.

## 👨‍💻 Developer

**Subrat Kumar Mallick**

Frontend Developer | React.js | JavaScript | Web Development

GitHub: [subratkumarmallick-9337](https://github.com/subratkumarmallick-9337)

## ⭐ Support

If you find this project useful, consider giving the repository a star.

---

**PrepPulse – Practice Smart. Build Confidence. Ace Your Interview. 🚀**
