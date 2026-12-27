
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  Send
} from "lucide-react";

import "./Enquiry.css";

gsap.registerPlugin(ScrollTrigger);

const initialForm = {
  name: "",
  email: "",
  phone: "",
  apartment: "",
  message: ""
};

function Enquiry() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const sectionRef = useRef(null);

  // GSAP entrance animations

  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.from(".enquiry-heading > *", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".enquiry-heading",
          start: "top 80%"
        }
      });

      gsap.from(".enquiry-form-wrapper", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".enquiry-main",
          start: "top 80%"
        }
      });

      gsap.from(".enquiry-contact-card", {
        x: 35,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".enquiry-main",
          start: "top 80%"
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Handle input changes

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: ""
    }));

    setSubmitted(false);
  };

  // Validate form

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your full name.";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must contain at least 2 characters.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      newErrors.phone = "Enter a valid 10-digit Indian mobile number.";
    }

    if (!formData.apartment) {
      newErrors.apartment = "Please select an apartment type.";
    }

    return newErrors;
  };

  // Submit form

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    // Demo submission: no backend connection yet.
    setErrors({});
    setSubmitted(true);
    setFormData(initialForm);
  };

  // WhatsApp enquiry

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      "Hello AURELIA RESIDENCES, I am interested in knowing more about your luxury residences. Please share the details."
    );

    // Replace with the actual business WhatsApp number.
    const whatsappNumber = "919999999999";

    window.open(
      `https://wa.me/${whatsappNumber}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      className="enquiry-section"
      id="enquiry"
      ref={sectionRef}
    >

      <div className="enquiry-container">

        {/* Section top */}

        <div className="enquiry-top">
          <span>06 — GET IN TOUCH</span>
          <span className="enquiry-top-line"></span>
          <span>YOUR NEXT CHAPTER BEGINS HERE</span>
        </div>

        {/* Heading */}

        <div className="enquiry-heading">

          <div>
            <p className="enquiry-eyebrow">
              <span></span>
              BEGIN YOUR JOURNEY
            </p>

            <h2>
              Your Dream Home
              <br />
              <em>Awaits You.</em>
            </h2>
          </div>

          <p className="enquiry-intro">
            Every extraordinary journey begins with
            a conversation. Connect with us and
            discover a new perspective on luxury living.
          </p>

        </div>

        {/* Main section */}

        <div className="enquiry-main">

          {/* Enquiry form */}

          <div className="enquiry-form-wrapper">

            <div className="enquiry-form-heading">
              <span>01 / YOUR DETAILS</span>
              <h3>Let's Connect.</h3>
              <p>
                Share your details and our team will
                help you explore the possibilities.
              </p>
            </div>

            <form
              className="enquiry-form"
              onSubmit={handleSubmit}
              noValidate
            >

              <div className="enquiry-field-row">

                <div className="enquiry-field">
                  <label htmlFor="name">FULL NAME *</label>

                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    aria-invalid={!!errors.name}
                  />

                  {errors.name && (
                    <small className="field-error">
                      {errors.name}
                    </small>
                  )}
                </div>

                <div className="enquiry-field">
                  <label htmlFor="email">EMAIL ADDRESS *</label>

                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                  />

                  {errors.email && (
                    <small className="field-error">
                      {errors.email}
                    </small>
                  )}
                </div>

              </div>

              <div className="enquiry-field-row">

                <div className="enquiry-field">
                  <label htmlFor="phone">MOBILE NUMBER *</label>

                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={handleChange}
                    maxLength={10}
                    inputMode="numeric"
                    autoComplete="tel-national"
                    aria-invalid={!!errors.phone}
                  />

                  {errors.phone && (
                    <small className="field-error">
                      {errors.phone}
                    </small>
                  )}
                </div>

                <div className="enquiry-field">
                  <label htmlFor="apartment">
                    APARTMENT PREFERENCE *
                  </label>

                  <select
                    id="apartment"
                    name="apartment"
                    value={formData.apartment}
                    onChange={handleChange}
                    aria-invalid={!!errors.apartment}
                  >
                    <option value="">Select apartment type</option>
                    <option value="2 BHK">2 BHK Residence</option>
                    <option value="3 BHK">3 BHK Residence</option>
                    <option value="4 BHK">4 BHK Residence</option>
                    <option value="Penthouse">Luxury Penthouse</option>
                  </select>

                  {errors.apartment && (
                    <small className="field-error">
                      {errors.apartment}
                    </small>
                  )}
                </div>

              </div>

              <div className="enquiry-field enquiry-message-field">
                <label htmlFor="message">YOUR MESSAGE</label>

                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  placeholder="Tell us what you are looking for..."
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

              <div className="enquiry-submit-row">

                <button
                  type="submit"
                  className="enquiry-submit"
                >
                  SEND ENQUIRY
                  <ArrowUpRight size={18} />
                </button>

                <span>
                  * REQUIRED FIELDS
                </span>

              </div>

              {submitted && (
                <div
                  className="enquiry-success"
                  role="status"
                >
                  <CheckCircle2 size={20} />

                  <div>
                    <strong>Thank you for your interest!</strong>
                    <p>
                      Your demo enquiry has been validated successfully.
                    </p>
                  </div>
                </div>
              )}

            </form>

          </div>

          {/* Contact information */}

          <aside className="enquiry-contact-card">

            <span className="contact-card-label">
              02 / LET'S TALK
            </span>

            <div className="contact-card-content">
              <span>WE WOULD LOVE TO HEAR FROM YOU</span>

              <h3>
                Let's make
                <br />
                something
                <br />
                <em>extraordinary.</em>
              </h3>

              <p>
                Have questions about your future home?
                Connect with our team for a personalised
                introduction to AURELIA.
              </p>

              <button
                className="whatsapp-button"
                type="button"
                onClick={handleWhatsApp}
              >
                CONNECT ON WHATSAPP
                <ArrowUpRight size={18} />
              </button>
            </div>

            <div className="contact-card-bottom">
              <span>DESIGNED FOR EXTRAORDINARY LIVING.</span>
              <Send size={18} />
            </div>

          </aside>

        </div>

      </div>

    </section>
  );
}

export default Enquiry;
