import { useState } from "react";
import Sidebar from "./components/sidebar";
import Navbar from "./components/navbar";
import Dashboard from "./pages/dasbord";
import QuestionBank from "./pages/Questionbank";
import MockInterview from "./pages/mockinterview";
import Bookmarks from "./pages/bookmarks";
import Analytics from "./pages/analytics";
import Settings from "./pages/settings";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  return (
    <div className="app-layout">

      <Sidebar
        onNavigate={setActivePage}
        activePage={activePage}
      />

      <main className="main-content">

        <Navbar activePage={activePage} />

        {activePage === "Dashboard" && <Dashboard />}

        {activePage === "Question Bank" && <QuestionBank />}

        {activePage === "Mock Interview" && <MockInterview />}

        {activePage === "Bookmarks" && <Bookmarks />}

        {activePage === "Analytics" && <Analytics />}

        {activePage === "Settings" && <Settings />}

      </main>
    </div>
  );
}

export default App;