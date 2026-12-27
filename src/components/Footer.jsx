
import {
  ArrowUpRight,
  MoveUp
} from "lucide-react";

import "./Footer.css";

function Footer() {

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="aurelia-footer">

      <div className="footer-container">

        {/* Main footer */}

        <div className="footer-main">

          <div className="footer-brand">

            <a href="#" className="footer-logo">
              AURELIA
              <span>RESIDENCES</span>
            </a>

            <p>
              A life beyond the ordinary.
              Thoughtfully envisioned spaces
              crafted around elegance, comfort
              and extraordinary living.
            </p>

         <div className="footer-socials">

            <a href="#" aria-label="Instagram">
                IG
            </a>

            <a href="#" aria-label="Facebook">
                FB
            </a>

            <a href="#" aria-label="LinkedIn">
                IN
            </a>

            </div>

          </div>

          {/* Navigation */}

          <div className="footer-column">
            <h4>EXPLORE</h4>

            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#residences">Residences</a>
            <a href="#amenities">Amenities</a>
            <a href="#gallery">Gallery</a>
            <a href="#location">Location</a>
          </div>

          {/* Contact */}

          <div className="footer-column">
            <h4>GET IN TOUCH</h4>

            <a href="#enquiry">Enquire Now</a>

            <a href="mailto:hello@aurelia.example">
              hello@aurelia.example
            </a>

            <a href="tel:+919999999999">
              +91 99999 99999
            </a>

            <p>
              Powai, Mumbai,
              Maharashtra, India
            </p>
          </div>

          {/* CTA */}

          <div className="footer-cta">
            <span>YOUR NEXT CHAPTER</span>

            <h3>
              Discover
              <br />
              <em>AURELIA.</em>
            </h3>

            <a href="#enquiry" className="footer-cta-link">
              BEGIN YOUR JOURNEY
              <ArrowUpRight size={17} />
            </a>
          </div>

        </div>

        {/* Footer divider */}

        <div className="footer-divider"></div>

        {/* Footer bottom */}

        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} AURELIA RESIDENCES.
            ALL RIGHTS RESERVED.
          </p>

          <p className="footer-demo-note">
            CONCEPT WEBSITE · DEMONSTRATION PROJECT
          </p>

          <button
            className="footer-back-top"
            onClick={scrollToTop}
          >
            BACK TO TOP
            <MoveUp size={16} />
          </button>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
