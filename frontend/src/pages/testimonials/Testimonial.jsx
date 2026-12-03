import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import "./Testimonial.css";

const testimonials = [
  {
    name: "Dr. Ananya Mehta",
    role: "Dermatologist",
    feedback:
      "LeoGard products have set a new benchmark in skincare and haircare. Their scientific approach and quality standards are truly commendable.",
  },
  {
    name: "Rahul Sharma",
    role: "Customer",
    feedback:
      "I have been using LeoGard’s face serum and sunscreen, and the results are amazing! Finally, a brand I can trust for my skin health.",
  },
  {
    name: "Priya Singh",
    role: "Nutritionist",
    feedback:
      "The nutraceutical range is top-notch. I confidently recommend LeoGard supplements to my clients for safe and effective results.",
  },
];

const Testimonial = () => {
  return (
    <div className="lg-testimonials-page">
      <section className="lg-page-hero">
        <div className="lg-container">
          <span className="lg-eyebrow">Testimonials</span>
          <h1 className="lg-heading">What People Say</h1>
          <p className="lg-lead">
            Trusted by dermatologists, nutritionists, and customers across India.
          </p>
        </div>
      </section>

      <section className="lg-section lg-section--white">
        <div className="lg-container">
          <div className="lg-testimonials-grid">
            {testimonials.map((t) => (
              <blockquote className="lg-quote-card" key={t.name}>
                <p>“{t.feedback}”</p>
                <footer>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>

          <div className="lg-testimonials-cta">
            <Link to="/products" className="lg-btn lg-btn--primary">
              Explore Products <FiArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonial;
