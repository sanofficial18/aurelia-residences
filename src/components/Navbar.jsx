
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NavLink, Link, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();

  // Navbar scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close menu and reset scroll on page change
  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""} ${menuOpen ? "menu-open" : ""}`}>

      {/* Logo */}

      <Link to="/" className="navbar-logo" onClick={closeMenu}>
        <span className="logo-main">AURELIA</span>
        <span className="logo-sub">RESIDENCES</span>
      </Link>

      {/* Navigation */}

      <nav className="nav-links">

        <NavLink to="/" end onClick={closeMenu}>
          Home
        </NavLink>

        <NavLink to="/about" onClick={closeMenu}>
          About
        </NavLink>

        <NavLink to="/residences" onClick={closeMenu}>
          Residences
        </NavLink>

        <NavLink to="/amenities" onClick={closeMenu}>
          Amenities
        </NavLink>

        <NavLink to="/gallery" onClick={closeMenu}>
          Gallery
        </NavLink>

        <NavLink to="/location" onClick={closeMenu}>
          Location
        </NavLink>

      </nav>

      {/* Enquiry Button */}

      <Link
        to="/enquiry"
        className="nav-enquire"
        onClick={closeMenu}
      >
        Enquire Now
        <ArrowUpRight size={16} />
      </Link>

      {/* Mobile Menu Button */}

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

    </header>
  );
}

export default Navbar;
