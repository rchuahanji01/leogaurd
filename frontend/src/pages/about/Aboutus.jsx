import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";
import AboutImg from "../../assets/catalog/ideglow-skin-brightening-serum.jpg";
import MissionImg from "../../assets/catalog/beyoxi-plus-capsules.jpg";
import "./Aboutus.css";

const CORE_VALUES = [
  {
    title: "Science & Innovation",
    text: "Every product is rooted in dermatological research and evidence-guided active selection.",
  },
  {
    title: "Quality First",
    text: "Manufactured in ISO and GMP-certified units adhering to strict standards of purity and safety.",
  },
  {
    title: "Holistic Wellness",
    text: "Supporting skin and hair health from the inside out through cosmeceuticals and nutraceuticals.",
  },
  {
    title: "Ethics & Sustainability",
    text: "Committed to responsible, cruelty-free, and conscientious pharmaceutical practices.",
  },
];

const PRESENCE_ITEMS = [
  {
    stat: "20+ States",
    title: "Nationwide Distribution",
    text: "Serving across 20+ states in India, ensuring timely delivery to both urban and rural regions.",
  },
  {
    stat: "ISO & GMP",
    title: "Certified Manufacturing",
    text: "ISO and GMP-certified manufacturing units meeting international quality benchmarks.",
  },
  {
    stat: "Clinicians",
    title: "Trusted by Professionals",
    text: "Recommended by dermatologists, trichologists, and wellness experts nationwide.",
  },
  {
    stat: "50,000+",
    title: "Customer Satisfaction",
    text: "50,000+ happy customers have experienced the LeoGard difference in skincare and haircare.",
  },
];

const Aboutus = () => {
  return (
    <div className="lg-about-page">
      <section className="lg-page-hero">
        <div className="lg-container">
          <span className="lg-eyebrow">About Us</span>
          <h1 className="lg-heading">About LeoGard Pharmaceuticals</h1>
          <p className="lg-lead">
            Redefining skin and hair wellness through dermatological science,
            certified quality, and compassionate care.
          </p>
        </div>
      </section>

      <section className="lg-section lg-section--white">
        <div className="lg-container lg-about-grid">
          <div className="lg-about-media">
            <img
              src={AboutImg}
              alt="LeoGard Pharmaceuticals story"
              fetchPriority="high"
              width="720"
              height="540"
            />
          </div>
          <div className="lg-about-copy">
            <span className="lg-eyebrow">Our Story</span>
            <h2 className="lg-heading">Pioneering Cosmeceutical Excellence</h2>
            <p>
              LeoGard Pharmaceuticals was founded with a vision to provide
              advanced, science-backed solutions in cosmeceuticals, trichology,
              and nutraceuticals. Our team brings together decades of experience
              in research, marketing, and manufacturing, blending innovation
              with care.
            </p>
            <p>
              We are pioneers in glutathione-based supplements, skincare, and
              haircare solutions — delivering wellness through safety,
              sustainability, and science.
            </p>
          </div>
        </div>
      </section>

      <section className="lg-section lg-section--sage">
        <div className="lg-container lg-about-grid lg-about-grid--reverse">
          <div className="lg-about-copy">
            <span className="lg-eyebrow">Purpose</span>
            <h2 className="lg-heading">Mission &amp; Vision</h2>
            <div className="lg-mv-list">
              <div className="lg-mv-card">
                <FiCheckCircle aria-hidden="true" />
                <div>
                  <h3>Our Mission</h3>
                  <p>
                    To create safe, effective, and innovative health and beauty
                    solutions that empower confidence and everyday well-being.
                  </p>
                </div>
              </div>
              <div className="lg-mv-card">
                <FiCheckCircle aria-hidden="true" />
                <div>
                  <h3>Our Vision</h3>
                  <p>
                    To become a global leader in cosmeceutical excellence —
                    trusted for quality, innovation, and care.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="lg-about-media">
            <img
              src={MissionImg}
              alt="LeoGard mission and vision"
              loading="lazy"
              decoding="async"
              width="720"
              height="540"
            />
          </div>
        </div>
      </section>

      <section className="lg-section lg-section--white">
        <div className="lg-container">
          <div className="lg-section-head">
            <div>
              <span className="lg-eyebrow">Principles</span>
              <h2 className="lg-heading">Our Core Values</h2>
            </div>
          </div>
          <div className="lg-values-grid">
            {CORE_VALUES.map((val) => (
              <div className="lg-value-card" key={val.title}>
                <h3>{val.title}</h3>
                <p>{val.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="lg-section lg-section--sand">
        <div className="lg-container">
          <div className="lg-section-head">
            <div>
              <span className="lg-eyebrow">Footprint</span>
              <h2 className="lg-heading">Our Presence &amp; Standards</h2>
            </div>
          </div>
          <div className="lg-values-grid">
            {PRESENCE_ITEMS.map((item) => (
              <div className="lg-presence-card" key={item.title}>
                <span className="lg-presence-card__stat">{item.stat}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="lg-section lg-section--white">
        <div className="lg-container">
          <div className="lg-about-cta">
            <h2>Let’s Build a Healthier Future Together</h2>
            <p>
              Partner with LeoGard Pharmaceuticals and explore our science-backed
              skincare, haircare, and nutraceutical portfolio.
            </p>
            <div className="lg-about-cta__actions">
              <Link to="/products" className="lg-btn lg-btn--primary">
                Explore Products <FiArrowRight aria-hidden="true" />
              </Link>
              <Link to="/contact" className="lg-btn lg-btn--outline">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Aboutus;
