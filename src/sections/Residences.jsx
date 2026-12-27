
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
import "./Residences.css";

gsap.registerPlugin(ScrollTrigger);

const residenceData = [
  {
    id: "01",
    type: "2 BHK RESIDENCES",
    title: "The Urban Retreat",
    description:
      "Thoughtfully designed spaces that bring together comfort, elegance and contemporary living.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
    tag: "CONTEMPORARY LIVING"
  },
  {
    id: "02",
    type: "3 BHK RESIDENCES",
    title: "The Elevated Home",
    description:
      "Expansive interiors and beautifully considered spaces designed around modern family life.",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
    tag: "REFINED COMFORT"
  },
  {
    id: "03",
    type: "4 BHK RESIDENCES",
    title: "The Grand Residence",
    description:
      "An expression of spacious luxury, with a sense of openness and exceptional everyday comfort.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    tag: "EXCLUSIVE LIVING"
  }
];

function Residences() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      // Section heading animation
      gsap.from(".residences-heading > *", {
        y: 45,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".residences-section",
          start: "top 75%"
        }
      });

      // Independent card reveal
      gsap.utils.toArray(".residence-card").forEach((card) => {
        gsap.from(card, {
          y: 65,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            toggleActions: "play none none none"
          }
        });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="residences-section"
      id="residences"
      ref={sectionRef}
    >

      <div className="residences-container">

        {/* Section header */}

        <div className="residences-top">
          <span>02 — THE RESIDENCES</span>
          <span className="residences-top-line"></span>
          <span>SPACES SHAPED AROUND YOU</span>
        </div>

        {/* Main heading */}

        <div className="residences-heading">

          <div>
            <p className="residences-eyebrow">
              <span></span>
              FIND YOUR PERFECT SPACE
            </p>

            <h2>
              Spaces That
              <br />
              Inspire <em>Living.</em>
            </h2>
          </div>

          <p className="residences-intro">
            Discover thoughtfully envisioned residences
            where contemporary architecture, beautiful
            interiors and elevated comfort come together.
          </p>

        </div>

        {/* Residence cards */}

        <div className="residences-grid">

          {residenceData.map((residence) => (

            <article className="residence-card" key={residence.id}>

              <div className="residence-image-wrapper">

                <img
                  src={residence.image}
                  alt={residence.title}
                  className="residence-image"
                />

                <span className="residence-tag">
                  {residence.tag}
                </span>

                <span className="residence-id">
                  {residence.id}
                </span>

                <a
                  href="#contact"
                  className="residence-image-link"
                  aria-label={`Enquire about ${residence.type}`}
                >
                  <MoveUpRight size={22} />
                </a>

              </div>

              <div className="residence-info">

                <span className="residence-type">
                  {residence.type}
                </span>

                <div className="residence-title-row">

                  <h3>{residence.title}</h3>

                  <ArrowUpRight
                    className="residence-title-arrow"
                    size={20}
                  />

                </div>

                <p>{residence.description}</p>

                <a href="#contact" className="residence-details">
                  ENQUIRE ABOUT THIS RESIDENCE
                  <span>↗</span>
                </a>

              </div>

            </article>

          ))}

        </div>

        {/* Bottom note */}

        <div className="residences-bottom">
          <p>
            EVERY DETAIL. THOUGHTFULLY CONSIDERED.
          </p>

          <a href="#contact">
            FIND YOUR RESIDENCE
            <ArrowUpRight size={17} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default Residences;
