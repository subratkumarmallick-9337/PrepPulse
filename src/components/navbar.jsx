import { Bell } from "lucide-react";

function Navbar({ activePage }) {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h2>{activePage}</h2>
      </div>

      <div className="navbar-right">
        <button className="navbar-icon">
          <Bell size={20} />
        </button>

        <div className="navbar-avatar">S</div>
      </div>
    </nav>
  );
}

export default Navbar;