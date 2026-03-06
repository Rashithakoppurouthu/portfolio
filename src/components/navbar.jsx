import "../styles/navbar.css";
import { FaMoon } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar">

      <h2 className="logo">
        
          <span className="name">Rashitha's</span>{" "}
          <span className="portfolio">Portfolio</span>
        
      </h2>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#education">Education</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>

        <li>
          <button className="moon">
            <FaMoon aria-label="Toggle dark mode" />
          </button>
        </li>

      </ul>

    </nav>
  );
}

export default Navbar;