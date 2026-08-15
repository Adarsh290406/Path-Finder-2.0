import { Link } from "react-router-dom";

function Sidebar({ isOpen, onClose }) {
  return (
    <nav className={`side-menu ${isOpen ? "active" : ""}`}>
      <div
        className="sidebar-close-btn"
        onClick={onClose}
        style={{
          position: "absolute",
          top: "1rem",
          right: "1.5rem",
          fontSize: "1.8rem",
          cursor: "pointer",
          color: "var(--text-light)",
          transition: "color 0.2s"
        }}
        onMouseEnter={(e) => e.target.style.color = "var(--primary-blue)"}
        onMouseLeave={(e) => e.target.style.color = "var(--text-light)"}
      >
        &times;
      </div>

      <Link to="/" className="menu-item" onClick={onClose}>
        Home
      </Link>

      <Link to="/dashboard" className="menu-item" onClick={onClose}>
        Dashboard
      </Link>

      <Link to="/courses" className="menu-item" onClick={onClose}>
        Courses
      </Link>

      <Link to="/institutions" className="menu-item" onClick={onClose}>
        Institutions
      </Link>

      <Link to="/resources" className="menu-item" onClick={onClose}>
        Free Resources
      </Link>
    </nav>
  );
}

export default Sidebar;
