import React, { useState } from "react";
import { FiMapPin, FiPhone, FiMail, FiClock, FiCheckCircle } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import "./Contact.css";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.message.trim()) {
      setStatusMessage("Please fill in your full name and message.");
      return;
    }

    const phoneNumber = "918928323069";
    const text = `New Enquiry from LeoGard Website%0AName: ${encodeURIComponent(
      form.name
    )}%0AEmail: ${encodeURIComponent(form.email || "N/A")}%0APhone: ${encodeURIComponent(
      form.phone || "N/A"
    )}%0ASubject: ${encodeURIComponent(
      form.subject || "Product Enquiry"
    )}%0AMessage: ${encodeURIComponent(form.message)}`;

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${text}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setStatusMessage(
      "Opening WhatsApp with your enquiry details. Our team will respond shortly."
    );
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <div className="lg-contact-page">
      <section className="lg-page-hero">
        <div className="lg-container">
          <span className="lg-eyebrow">Get in Touch</span>
          <h1 className="lg-heading">Contact LeoGard Pharmaceuticals</h1>
          <p className="lg-lead">
            Have questions about our skincare, haircare, nutraceuticals, or
            distribution partnerships? Reach our team directly.
          </p>
        </div>
      </section>

      <section className="lg-section lg-section--white">
        <div className="lg-container lg-contact-grid">
          <div className="lg-contact-info">
            <h2>Direct Contact Details</h2>
            <p className="lg-contact-info__lead">
              Connect with our Mumbai head office via WhatsApp, phone, email, or
              the enquiry form.
            </p>

            <div className="lg-info-cards">
              <div className="lg-info-card">
                <FiMapPin aria-hidden="true" />
                <div>
                  <h3>Head Office</h3>
                  <p>LeoGard Pharmaceuticals Pvt. Ltd., Mumbai, India</p>
                </div>
              </div>

              <div className="lg-info-card">
                <FiPhone aria-hidden="true" />
                <div>
                  <h3>Phone &amp; WhatsApp</h3>
                  <p>
                    <a
                      href="https://wa.me/918928323069"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      +91 89283-23069
                    </a>
                  </p>
                </div>
              </div>

              <div className="lg-info-card">
                <FiMail aria-hidden="true" />
                <div>
                  <h3>Email</h3>
                  <p>
                    <a href="mailto:leogardp@gmail.com">leogardp@gmail.com</a>
                  </p>
                </div>
              </div>

              <div className="lg-info-card">
                <FiClock aria-hidden="true" />
                <div>
                  <h3>Working Hours</h3>
                  <p>Mon – Sat: 9:00 AM – 7:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          <form className="lg-contact-form" onSubmit={handleSubmit}>
            <h2>Send an Enquiry</h2>
            <p className="lg-contact-form__sub">
              Submitting this form opens a pre-filled WhatsApp message directly
              with our team.
            </p>

            <div className="lg-form-row">
              <label className="lg-field">
                <span>Full Name *</span>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </label>

              <label className="lg-field">
                <span>Phone</span>
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={handleChange}
                />
              </label>
            </div>

            <div className="lg-form-row">
              <label className="lg-field">
                <span>Email</span>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                />
              </label>

              <label className="lg-field">
                <span>Subject</span>
                <input
                  type="text"
                  name="subject"
                  placeholder="Product enquiry, distribution, etc."
                  value={form.subject}
                  onChange={handleChange}
                />
              </label>
            </div>

            <label className="lg-field">
              <span>Message *</span>
              <textarea
                name="message"
                rows="5"
                value={form.message}
                onChange={handleChange}
                required
              />
            </label>

            {statusMessage && (
              <div className="lg-form-status" role="status">
                <FiCheckCircle aria-hidden="true" />
                <span>{statusMessage}</span>
              </div>
            )}

            <button type="submit" className="lg-btn lg-btn--primary">
              <FaWhatsapp aria-hidden="true" /> Send via WhatsApp
            </button>
          </form>
        </div>
      </section>

      <section className="lg-section lg-section--sage">
        <div className="lg-container">
          <div className="lg-map-frame">
            <iframe
              title="LeoGard Pharmaceuticals Mumbai Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.836994!2d72.877655!3d19.076090!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c630b!2sMumbai%2C%20Maharashtra%2C%20India!5e0!3m2!1sen!2sin!4v1700000000000"
              width="100%"
              height="380"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
