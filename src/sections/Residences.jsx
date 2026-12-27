
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  MoveUpRight,
  Maximize,
  BedDouble,
  Bath,
  Search
} from "lucide-react";
import "./Residences.css";

gsap.registerPlugin(ScrollTrigger);

// Demonstration property data.
// Replace prices and areas with verified project details later.

const residenceData = [
  {
    id: "01",
    bhk: "2 BHK",
    type: "2 BHK RESIDENCES",
    title: "The Urban Retreat",
    description:
      "Thoughtfully designed spaces that bring together comfort, elegance and contemporary living.",
    price: "₹1.85 Cr*",
    area: "850 sq. ft.*",
    bedrooms: 2,
    bathrooms: 2,
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
    tag: "CONTEMPORARY LIVING"
  },
  {
    id: "02",
    bhk: "3 BHK",
    type: "3 BHK RESIDENCES",
    title: "The Elevated Home",
    description:
      "Expansive interiors and beautifully considered spaces designed around modern family life.",
    price: "₹2.65 Cr*",
    area: "1250 sq. ft.*",
    bedrooms: 3,
    bathrooms: 3,
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
    tag: "REFINED COMFORT"
  },
  {
    id: "03",
    bhk: "4 BHK",
    type: "4 BHK RESIDENCES",
    title: "The Grand Residence",
    description:
      "An expression of spacious luxury, with a sense of openness and exceptional everyday comfort.",
    price: "₹3.95 Cr*",
    area: "1850 sq. ft.*",
    bedrooms: 4,
    bathrooms: 4,
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    tag: "EXCLUSIVE LIVING"
  }
];

function Residences() {
  const sectionRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");

  // Filter properties
  const filteredResidences = residenceData.filter((residence) => {
    const matchesFilter =
      activeFilter === "ALL" || residence.bhk === activeFilter;

    const matchesSearch =
      residence.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      residence.bhk.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  // GSAP animations
  useEffect(() => {
    const ctx = gsap.context(() => {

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

      gsap.from(".residence-card", {
        y: 55,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".residences-grid",
          start: "top 85%"
        }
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

        {/* Section top line */}

        <div className="residences-top">
          <span>02 — THE RESIDENCES</span>
          <span className="residences-top-line"></span>
          <span>SPACES SHAPED AROUND YOU</span>
        </div>

        {/* Heading */}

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

        {/* Property search and filters */}

        <div className="residences-toolbar">

          <div className="residence-search">
            <Search size={17} />

            <input
              type="text"
              placeholder="Search your residence..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="residence-filters">

            {["ALL", "2 BHK", "3 BHK", "4 BHK"].map((filter) => (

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

        {/* Property cards */}

        <div className="residences-grid">

          {filteredResidences.length > 0 ? (

            filteredResidences.map((residence) => (

              <article
                className="residence-card"
                key={residence.id}
              >

                <div className="residence-image-wrapper">

                  <img
                    src={residence.image}
                    alt={residence.title}
                    className="residence-image"
                    loading="lazy"
                  />

                  <span className="residence-tag">
                    {residence.tag}
                  </span>

                  <span className="residence-id">
                    {residence.id}
                  </span>

                  <Link
                    to="/enquiry"
                    className="residence-image-link"
                    aria-label={`Enquire about ${residence.title}`}
                  >
                    <MoveUpRight size={22} />
                  </Link>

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

                  {/* Property information */}

                  <div className="residence-specs">

                    <span>
                      <Maximize size={15} />
                      {residence.area}
                    </span>

                    <span>
                      <BedDouble size={15} />
                      {residence.bedrooms} Bedrooms
                    </span>

                    <span>
                      <Bath size={15} />
                      {residence.bathrooms} Baths
                    </span>

                  </div>

                  {/* Pricing */}

                  <div className="residence-price">

                    <span>STARTING FROM</span>

                    <h4>{residence.price}</h4>

                  </div>

                  {/* Enquiry button */}

                  <Link
                    to="/enquiry"
                    className="residence-details"
                  >
                    ENQUIRE ABOUT THIS RESIDENCE
                    <ArrowUpRight size={17} />
                  </Link>

                </div>

              </article>

            ))

          ) : (

            <div className="residence-empty">
              <h3>No residences found.</h3>
              <p>Try another configuration or search term.</p>

              <button
                onClick={() => {
                  setActiveFilter("ALL");
                  setSearchTerm("");
                }}
              >
                Clear Filters
              </button>
            </div>

          )}

        </div>

        {/* Bottom note */}

        <div className="residences-bottom">

          <p>
            EVERY DETAIL. THOUGHTFULLY CONSIDERED.
          </p>

          <Link to="/enquiry">
            FIND YOUR RESIDENCE
            <ArrowUpRight size={17} />
          </Link>

        </div>

        <p className="residence-disclaimer">
          *All prices and areas are illustrative demonstration
          values and not actual project specifications.
        </p>

      </div>
    </section>
  );
}

export default Residences;
