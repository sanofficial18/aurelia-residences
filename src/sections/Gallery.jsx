
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  X,
  Maximize2
} from "lucide-react";

import "./Gallery.css";

gsap.registerPlugin(ScrollTrigger);

const galleryData = [
  {
    id: 1,
    category: "Exterior",
    title: "Architecture in Harmony",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=90"
  },
  {
    id: 2,
    category: "Interiors",
    title: "Spaces of Elegance",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=90"
  },
  {
    id: 3,
    category: "Lifestyle",
    title: "A Moment of Relaxation",
    image:
      "https://images.unsplash.com/photo-1572331165267-854da2b10ccc?auto=format&fit=crop&w=1800&q=90"
  },
  {
    id: 4,
    category: "Exterior",
    title: "Contemporary Living",
   image:
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=90"
  },
  {
    id: 5,
    category: "Interiors",
    title: "Designed Around Comfort",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=90"
  },
  {
    id: 6,
    category: "Lifestyle",
    title: "Elevated Experiences",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1800&q=90"
  }
];

const filters = ["All", "Exterior", "Interiors", "Lifestyle"];

function Gallery() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeImage, setActiveImage] = useState(null);

  const galleryRef = useRef(null);

  const filteredImages = galleryData.filter((item) => {
    return (
      activeFilter === "All" ||
      item.category === activeFilter
    );
  });

  // Gallery entrance and image reveal animations

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gallery-heading > *", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".gallery-heading",
          start: "top 80%"
        }
      });

      gsap.from(".gallery-card", {
        y: 55,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".gallery-grid",
          start: "top 85%"
        }
      });

    }, galleryRef);

    return () => ctx.revert();
  }, [activeFilter]);

  // Lock background scrolling while lightbox is open

  useEffect(() => {
    document.body.style.overflow =
      activeImage !== null ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [activeImage]);

  // Keyboard navigation

  useEffect(() => {
    if (activeImage === null) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveImage(null);
      }

      if (event.key === "ArrowRight") {
        showNextImage();
      }

      if (event.key === "ArrowLeft") {
        showPreviousImage();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeImage]);

  const showNextImage = () => {
    setActiveImage((current) => {
      if (current === null) return null;

      return (current + 1) % galleryData.length;
    });
  };

  const showPreviousImage = () => {
    setActiveImage((current) => {
      if (current === null) return null;

      return (
        current - 1 + galleryData.length
      ) % galleryData.length;
    });
  };

  return (
    <section
      className="gallery-section"
      id="gallery"
      ref={galleryRef}
    >

      <div className="gallery-container">

        {/* Section top */}

        <div className="gallery-top">
          <span>04 — THE GALLERY</span>
          <span className="gallery-top-line"></span>
          <span>AN EXPRESSION OF ELEGANCE</span>
        </div>

        {/* Heading */}

        <div className="gallery-heading">

          <div>
            <p className="gallery-eyebrow">
              <span></span>
              A VISUAL JOURNEY
            </p>

            <h2>
              Every Frame,
              <br />
              <em>A Story.</em>
            </h2>
          </div>

          <p className="gallery-intro">
            Explore the architecture, interiors and
            lifestyle envisioned at AURELIA RESIDENCES.
            Discover the details that make every space
            extraordinary.
          </p>

        </div>

        {/* Filters */}

        <div className="gallery-filters">

          <span className="gallery-filter-label">
            EXPLORE THE COLLECTION
          </span>

          <div className="gallery-filter-buttons">

            {filters.map((filter) => (
              <button
                key={filter}
                className={
                  activeFilter === filter ? "active" : ""
                }
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}

          </div>

        </div>

        {/* Gallery grid */}

        <div className="gallery-grid">

          {filteredImages.map((item) => {

            const originalIndex = galleryData.findIndex(
              (image) => image.id === item.id
            );

            return (
              <article
                className="gallery-card"
                key={item.id}
                onClick={() => setActiveImage(originalIndex)}
              >

                <div className="gallery-image-wrapper">

                  <img
                    src={item.image}
                    alt={item.title}
                    className="gallery-image"
                    loading="lazy"
                  />

                  <div className="gallery-image-overlay"></div>

                  <span className="gallery-card-category">
                    {item.category}
                  </span>

                  <button
                    className="gallery-expand"
                    aria-label={`View ${item.title}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      setActiveImage(originalIndex);
                    }}
                  >
                    <Maximize2 size={18} />
                  </button>

                  <div className="gallery-card-info">
                    <span>{item.title}</span>
                    <ArrowUpRight size={20} />
                  </div>

                </div>

              </article>
            );
          })}

        </div>

        {/* Bottom strip */}

        <div className="gallery-bottom">
          <p>
            BEAUTY IN EVERY DETAIL.
          </p>

          <span>
            {filteredImages.length} VISUAL STORIES
          </span>
        </div>

      </div>

      {/* Lightbox */}

      {activeImage !== null && (

        <div
          className="gallery-lightbox"
          onClick={() => setActiveImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image gallery preview"
        >

          <button
            className="lightbox-close"
            onClick={() => setActiveImage(null)}
            aria-label="Close gallery"
          >
            <X size={25} />
          </button>

          <button
            className="lightbox-nav lightbox-prev"
            onClick={(event) => {
              event.stopPropagation();
              showPreviousImage();
            }}
            aria-label="Previous image"
          >
            <ArrowLeft size={23} />
          </button>

          <div
            className="lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >

            <img
              src={galleryData[activeImage].image}
              alt={galleryData[activeImage].title}
              className="lightbox-image"
            />

            <div className="lightbox-caption">
              <div>
                <span>
                  {galleryData[activeImage].category}
                </span>

                <h3>
                  {galleryData[activeImage].title}
                </h3>
              </div>

              <p>
                {String(activeImage + 1).padStart(2, "0")}
                {" / "}
                {String(galleryData.length).padStart(2, "0")}
              </p>
            </div>

          </div>

          <button
            className="lightbox-nav lightbox-next"
            onClick={(event) => {
              event.stopPropagation();
              showNextImage();
            }}
            aria-label="Next image"
          >
            <ArrowRight size={23} />
          </button>

        </div>
      )}

    </section>
  );
}

export default Gallery;
