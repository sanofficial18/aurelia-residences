
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import "./Hero.css";

function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out"
        }
      });

      tl.from(".hero-image", {
        scale: 1.15,
        duration: 2
      })
      .from(".hero-eyebrow", {
        y: 25,
        opacity: 0,
        duration: 0.8
      }, "-=1.2")
    .from(".hero-line", {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.2
      }, "-=0.5")

      .from(".hero-description, .hero-actions", {
        y: 25,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2
      }, "-=0.4")
      .from(".hero-bottom", {
        opacity: 0,
        y: 15,
        duration: 0.8
      }, "-=0.3");

    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" id="home" ref={heroRef}>

      <div className="hero-image"></div>

      <div className="hero-overlay"></div>

      <div className="hero-content">

        <p className="hero-eyebrow">
          <span></span>
          LUXURY RESIDENCES
          <span></span>
        </p>

        <h1 className="hero-title">
        <span className="hero-line">A Life Beyond</span>

        <span className="hero-line hero-title-second">
            the Ordinary.
        </span>
        </h1>

        <p className="hero-description">
          Where timeless architecture meets modern living.
          Discover a lifestyle crafted around elegance,
          comfort and extraordinary experiences.
        </p>

        <div className="hero-actions">
          <a href="#residences" className="hero-button">
            EXPLORE RESIDENCES
            <ArrowUpRight size={17} />
          </a>

          <a href="#about" className="hero-text-link">
            DISCOVER AURELIA
          </a>
        </div>

      </div>

      <div className="hero-bottom">

        <div className="hero-location">
          <span className="location-line"></span>
          <span>AN ADDRESS OF DISTINCTION</span>
        </div>

        <a href="#about" className="scroll-indicator">
          SCROLL TO EXPLORE
          <ChevronDown size={17} />
        </a>

        <span className="hero-index">01 / 05</span>

      </div>

    </section>
  );
}

export default Hero;
