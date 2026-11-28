import {
  LayoutDashboard,
  BookOpen,
  Target,
  Bookmark,
  BarChart3,
  Settings
} from "lucide-react";

function Sidebar({ onNavigate, activePage }) {
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Question Bank", icon: BookOpen },
    { name: "Mock Interview", icon: Target },
    { name: "Bookmarks", icon: Bookmark },
    { name: "Analytics", icon: BarChart3 },
    { name: "Settings", icon: Settings }
  ];

  return (
    <aside className="sidebar">
      <h2 className="logo">
        Prep<span>Pulse.</span>
      </h2>

      <p className="menu-title">MAIN MENU</p>

      <nav>
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <a
              href="#"
              key={item.name}
              className={`nav-link ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.name);
              }}
            >
              <Icon size={19} />
              {item.name}
            </a>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <p>Keep learning. Keep growing. 🚀</p>
      </div>
    </aside>
  );
}

export default Sidebar;