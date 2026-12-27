
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  MapPin,
  ArrowUpRight,
  Navigation
} from "lucide-react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./Location.css";

gsap.registerPlugin(ScrollTrigger);

// Fictional AURELIA demonstration pin and approximate
// landmark coordinates around Powai.

const locations = [
  {
    id: 1,
    name: "AURELIA RESIDENCES",
    type: "DEMO PROJECT LOCATION",
    position: [19.1176, 72.9060],
    featured: true
  },
  {
    id: 2,
    name: "Powai Lake",
    type: "NATURE & RECREATION",
    position: [19.1250, 72.9050]
  },
  {
    id: 3,
    name: "Hiranandani Gardens",
    type: "LIFESTYLE DESTINATION",
    position: [19.1185, 72.9120]
  },
  {
    id: 4,
    name: "IIT Bombay",
    type: "EDUCATION",
    position: [19.1334, 72.9133]
  },
  {
    id: 5,
    name: "R City Mall",
    type: "SHOPPING & ENTERTAINMENT",
    position: [19.0995, 72.9160]
  }
];

// Custom map markers

const createMarkerIcon = (featured = false) => {
  return L.divIcon({
    className: "aurelia-map-marker-wrapper",
    html: featured
      ? '<div class="aurelia-map-marker featured"><span>A</span></div>'
      : '<div class="aurelia-map-marker"><span></span></div>',
    iconSize: featured ? [42, 42] : [22, 22],
    iconAnchor: featured ? [21, 21] : [11, 11]
  });
};

// Move map when a location is selected

function MapController({ selectedLocation }) {
  const map = useMap();

  useEffect(() => {
    if (selectedLocation) {
      map.flyTo(selectedLocation.position, 15, {
        duration: 1.2
      });
    }
  }, [selectedLocation, map]);

  return null;
}

function Location() {
  const [selectedLocation, setSelectedLocation] =
    useState(locations[0]);

  const sectionRef = useRef(null);

  // Scroll animations

  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.from(".location-header > *", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".location-header",
          start: "top 80%"
        }
      });

      gsap.from(".location-map-wrapper", {
        y: 50,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".location-main",
          start: "top 80%"
        }
      });

      gsap.from(".location-sidebar", {
        x: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".location-main",
          start: "top 80%"
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="location-section"
      id="location"
      ref={sectionRef}
    >

      <div className="location-container">

        {/* Section top */}

        <div className="location-top">
          <span>05 — THE LOCATION</span>
          <span className="location-top-line"></span>
          <span>CONNECTED TO WHAT MATTERS</span>
        </div>

        {/* Heading */}

        <div className="location-header">

          <div>
            <p className="location-eyebrow">
              <span></span>
              THE ART OF CONNECTED LIVING
            </p>

            <h2>
              A Location
              <br />
              <em>Beyond Compare.</em>
            </h2>
          </div>

          <p className="location-intro">
            Set in the vibrant surroundings of Powai,
            Mumbai, discover a lifestyle inspired by
            convenience, connectivity and the beauty
            of urban living.
          </p>

        </div>

        {/* Map and landmark list */}

        <div className="location-main">

          <div className="location-map-wrapper">

            <div className="location-map-label">
              <MapPin size={15} />
              POWAI, MUMBAI
            </div>

            <MapContainer
              center={[19.1176, 72.9060]}
              zoom={14}
              scrollWheelZoom={false}
              className="aurelia-map"
            >

              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <MapController
                selectedLocation={selectedLocation}
              />

              {locations.map((location) => (

                <Marker
                  key={location.id}
                  position={location.position}
                  icon={createMarkerIcon(location.featured)}
                  eventHandlers={{
                    click: () => setSelectedLocation(location)
                  }}
                >
                  <Popup>
                    <strong>{location.name}</strong>
                    <br />
                    {location.type}
                  </Popup>
                </Marker>

              ))}

            </MapContainer>

            <div className="location-map-footer">
              <span>INTERACTIVE LOCATION MAP</span>
              <span>POWAI · MUMBAI</span>
            </div>

          </div>

          {/* Landmark sidebar */}

          <div className="location-sidebar">

            <div className="location-sidebar-heading">
              <span>NEARBY DESTINATIONS</span>
              <span>05 LOCATIONS</span>
            </div>

            <div className="location-list">

              {locations.map((location) => (

                <button
                  key={location.id}
                  className={`location-item ${
                    selectedLocation.id === location.id
                      ? "active"
                      : ""
                  }`}
                  onClick={() => setSelectedLocation(location)}
                >

                  <span className="location-item-number">
                    {String(location.id).padStart(2, "0")}
                  </span>

                  <span className="location-item-content">
                    <strong>{location.name}</strong>
                    <small>{location.type}</small>
                  </span>

                  <ArrowUpRight
                    size={18}
                    className="location-item-arrow"
                  />

                </button>

              ))}

            </div>

            <div className="location-selected-info">
              <span>SELECTED DESTINATION</span>

              <h3>{selectedLocation.name}</h3>

              <p>
                {selectedLocation.featured
                  ? "Fictional AURELIA demonstration project marker."
                  : "Explore this destination on the interactive Powai map."}
              </p>
            </div>

          </div>

        </div>

        {/* Bottom note */}

        <div className="location-bottom">
          <p>
            A NEIGHBOURHOOD THAT CONNECTS YOU TO MORE.
          </p>

          <span>
            <Navigation size={14} />
            EXPLORE POWAI
          </span>
        </div>

        <p className="location-disclaimer">
          DEMONSTRATION CONCEPT · PROJECT LOCATION AND PIN ARE FICTIONAL.
          LANDMARK MARKERS ARE APPROXIMATE. NO DISTANCES OR TRAVEL TIMES
          ARE REPRESENTED AS VERIFIED PROJECT CONNECTIVITY.
        </p>

      </div>

    </section>
  );
}

export default Location;
