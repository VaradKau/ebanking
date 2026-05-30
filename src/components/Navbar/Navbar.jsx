import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container nav-wrapper">

        <div className="logo">N7</div>

        <ul className="nav-links">
          <li>Solutions</li>
          <li>Resources</li>
          <li>About Us</li>
        </ul>

        <button className="outline-btn">
          REQUEST DEMO
        </button>

      </div>
    </nav>
  );
}