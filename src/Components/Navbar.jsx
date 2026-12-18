import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar-container">
      <h2>MyShopping</h2>
      <div className="navbar-link">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/shopping">Shopping</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
}

export default Navbar;
