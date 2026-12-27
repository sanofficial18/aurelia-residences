
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import "./About.css";

gsap.registerPlugin(ScrollTrigger);

function About() {
  const aboutRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      // Image reveal
      gsap.from(".about-image", {
        clipPath: "inset(0 0 100% 0)",
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-section",
          start: "top 75%"
        }
      });

        // Image parallax effect

        gsap.to(".about-image", {
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
            trigger: ".about-image-wrapper",
            start: "top bottom",
            end: "bottom top",
            scrub: 1
        }
        });

      // About text animation
      gsap.from(".about-label, .about-heading, .about-description, .about-link", {
        y: 45,
        opacity: 0,
        duration: 1,
        stagger: 0.18,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-content",
          start: "top 75%"
        }
      });
        // Independent highlight card animations

        gsap.utils.toArray(".highlight-card").forEach((card, index) => {

        gsap.from(card, {
            y: 60,
            opacity: 0,
            duration: 1,
            delay: index * 0.12,
            ease: "power3.out",

            scrollTrigger: {
            trigger: card,
            start: "top 90%",
            toggleActions: "play none none none"
            }
        });

        });
    }, aboutRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="about-section" id="about" ref={aboutRef}>

      <div className="about-container">

        {/* Section heading */}

        <div className="about-top">
          <span className="about-number">01 — THE PHILOSOPHY</span>
          <span className="about-top-line"></span>
          <span className="about-top-text">
            CRAFTED FOR EXTRAORDINARY LIVING
          </span>
        </div>

        {/* Main content */}

        <div className="about-main">

          <div className="about-image-wrapper">
           <div className="about-image-frame">
            <img
                className="about-image"
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85"
                alt="Contemporary luxury residential architecture"
            />
            </div>

            <div className="about-image-caption">
              <span>01 / ARCHITECTURE</span>
              <span>TIMELESS BY DESIGN</span>
            </div>

            <div className="about-image-stamp">
              <span>A</span>
              <small>EST. ELEGANCE</small>
            </div>
          </div>

          <div className="about-content">

            <p className="about-label">
              <span></span>
              INTRODUCING AURELIA
            </p>

            <h2 className="about-heading">
              More Than
              <br />
              A Residence.
              <br />
              <em>A Way of Life.</em>
            </h2>

            <div className="about-divider"></div>

            <p className="about-description">
              AURELIA RESIDENCES is envisioned as a place
              where thoughtful architecture meets refined
              everyday living.

              Every detail reflects a harmony of space,
              comfort and timeless elegance, creating an
              experience that feels truly exceptional.
            </p>

            <p className="about-description secondary">
              From beautifully considered spaces to a
              lifestyle shaped around comfort, discover
              a new perspective on contemporary living.
            </p>

            <a href="#residences" className="about-link">
              DISCOVER THE RESIDENCES
              <span><ArrowUpRight size={18} /></span>
            </a>

          </div>
        </div>

        {/* Project highlights */}

        <div className="about-highlights">

          <div className="highlight-card">
            <span className="highlight-number">01</span>
            <h3>Thoughtful Architecture</h3>
            <p>
              Contemporary design with an emphasis on
              elegance, light and space.
            </p>
          </div>

          <div className="highlight-card">
            <span className="highlight-number">02</span>
            <h3>Elevated Lifestyle</h3>
            <p>
              Spaces envisioned to bring comfort,
              relaxation and everyday convenience.
            </p>
          </div>

          <div className="highlight-card">
            <span className="highlight-number">03</span>
            <h3>Timeless Design</h3>
            <p>
              A refined aesthetic that balances
              modern sensibilities with lasting appeal.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;
