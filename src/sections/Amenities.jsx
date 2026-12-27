
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Plus } from "lucide-react";
import "./Amenities.css";

gsap.registerPlugin(ScrollTrigger);

const amenitiesData = [
  {
    id: "01",
    name: "Infinity Swimming Pool",
    category: "LEISURE & RELAXATION",
    description:
      "Unwind above the everyday with a beautifully envisioned pool experience, designed for moments of calm and relaxation.",
    image:
      "https://images.unsplash.com/photo-1572331165267-854da2b10ccc?auto=format&fit=crop&w=1600&q=85"
  },
  {
    id: "02",
    name: "Fitness Centre",
    category: "HEALTH & WELLNESS",
    description:
      "A dedicated wellness space envisioned to support an active lifestyle with comfort and convenience.",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1600&q=85"
  },
  {
    id: "03",
    name: "Landscaped Gardens",
    category: "NATURE & SERENITY",
    description:
      "Discover peaceful green spaces where thoughtfully planned landscapes offer a refreshing everyday escape.",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1600&q=85"
  },
  {
    id: "04",
    name: "Exclusive Clubhouse",
    category: "COMMUNITY & CONNECTION",
    description:
      "A welcoming social destination imagined for meaningful conversations, shared moments and memorable experiences.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85"
  },
  {
    id: "05",
    name: "Children's Play Area",
    category: "FAMILY & RECREATION",
    description:
      "Dedicated spaces designed to encourage play, discovery and joyful moments for younger residents.",
    image:
      "https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=1600&q=85"
  },
  {
    id: "06",
    name: "Sky Lounge",
    category: "ELEVATED EXPERIENCES",
    description:
      "A refined retreat envisioned for unwinding, connecting and enjoying the beauty of elevated living.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=85"
  }
];

function Amenities() {
  const [activeAmenity, setActiveAmenity] = useState(0);

  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);

  const selectedAmenity = amenitiesData[activeAmenity];

  // Section entrance animation

  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.from(".amenities-header > *", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".amenities-section",
          start: "top 75%"
        }
      });

      gsap.from(".amenities-list", {
        x: -40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".amenities-main",
          start: "top 80%"
        }
      });

      gsap.from(".amenities-visual", {
        x: 50,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".amenities-main",
          start: "top 80%"
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Animate image and text whenever an amenity changes

  useEffect(() => {
    if (!imageRef.current || !contentRef.current) return;

    const elements = [
      imageRef.current,
      contentRef.current
    ];

    gsap.fromTo(
      elements,
      {
        opacity: 0,
        y: 15,
        scale: 0.98
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out"
      }
    );
  }, [activeAmenity]);

  return (
    <section
      className="amenities-section"
      id="amenities"
      ref={sectionRef}
    >

      <div className="amenities-container">

        {/* Header */}

        <div className="amenities-top">
          <span>03 — THE LIFESTYLE</span>
          <span className="amenities-top-line"></span>
          <span>EXPERIENCES BEYOND EXPECTATIONS</span>
        </div>

        <div className="amenities-header">

          <div>
            <p className="amenities-eyebrow">
              <span></span>
              DESIGNED AROUND YOU
            </p>

            <h2>
              A World of
              <br />
              <em>Possibilities.</em>
            </h2>
          </div>

          <p className="amenities-intro">
            Discover thoughtfully imagined spaces that
            bring together wellness, recreation and
            meaningful moments. Experience a lifestyle
            where every day offers something special.
          </p>

        </div>

        {/* Interactive content */}

        <div className="amenities-main">

          {/* Amenity selection list */}

          <div className="amenities-list">

            <div className="amenities-list-heading">
              <span>EXPLORE AMENITIES</span>
              <span>06 EXPERIENCES</span>
            </div>

            {amenitiesData.map((amenity, index) => (

              <button
                key={amenity.id}
                className={`amenity-item ${
                  activeAmenity === index ? "active" : ""
                }`}
                onClick={() => setActiveAmenity(index)}
                aria-pressed={activeAmenity === index}
              >

                <span className="amenity-number">
                  {amenity.id}
                </span>

                <span className="amenity-name">
                  {amenity.name}
                </span>

                <span className="amenity-icon">
                  <Plus size={17} />
                </span>

              </button>

            ))}

            <p className="amenities-list-note">
              SELECT AN EXPERIENCE TO DISCOVER MORE
            </p>

          </div>

          {/* Active amenity image */}

          <div className="amenities-visual">

            <div className="amenities-image-wrapper">

              <img
                ref={imageRef}
                src={selectedAmenity.image}
                alt={selectedAmenity.name}
                className="amenities-image"
              />

              <div className="amenities-image-overlay"></div>

              <div className="amenities-image-number">
                {selectedAmenity.id} / 06
              </div>

              <div className="amenities-image-caption">
                AURELIA EXPERIENCES
              </div>

            </div>

            <div
              className="amenities-detail"
              ref={contentRef}
            >

              <div>
                <span className="amenity-category">
                  {selectedAmenity.category}
                </span>

                <h3>{selectedAmenity.name}</h3>

                <p>{selectedAmenity.description}</p>
              </div>

              <a
                href="#contact"
                className="amenities-enquire"
                aria-label={`Enquire about ${selectedAmenity.name}`}
              >
                <ArrowUpRight size={21} />
              </a>

            </div>

          </div>

        </div>

        {/* Bottom strip */}

        <div className="amenities-bottom">
          <p>
            EVERY MOMENT, BEAUTIFULLY IMAGINED.
          </p>

          <a href="#contact">
            EXPLORE YOUR LIFESTYLE
            <ArrowUpRight size={17} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default Amenities;
