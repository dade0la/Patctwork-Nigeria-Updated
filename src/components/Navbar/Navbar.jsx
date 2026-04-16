import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">MySite</div>

      <ul className="nav-links">
        <li>Home</li>
        <li>Services</li>
        <li>Contact</li>
      </ul>

      <button className="nav-btn">Get Started</button>
    </nav>
  );
};

export default Navbar;