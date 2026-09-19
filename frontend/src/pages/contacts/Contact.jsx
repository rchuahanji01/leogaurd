import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.message) {
      alert("Please fill in Name and Message fields.");
      return;
    }

    const phoneNumber = "918928323069"; // ✅ WhatsApp number (India code included)
    const text = `📩 *New Message from LeoGard Website*%0A
👤 *Name:* ${form.name}%0A
📧 *Email:* ${form.email || "N/A"}%0A
📞 *Phone:* ${form.phone || "N/A"}%0A
🧾 *Subject:* ${form.subject || "N/A"}%0A
💬 *Message:* ${form.message}`;

    // Open WhatsApp chat
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${text}`;
    window.open(whatsappUrl, "_blank");

    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <h1>Contact Us</h1>
        <p>Have questions about our products or partnerships? We’d love to hear from you on WhatsApp!</p>
      </section>

      {/* Info + Form */}
      <section className="contact-grid">
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>Reach out to us via WhatsApp or use the form below to message us directly.</p>

          <div className="info-card">
            <h3>Head Office</h3>
            <p>LeoGard Pharmaceuticals, Mumbai, India</p>
          </div>
          <div className="info-card">
            <h3>WhatsApp</h3>
            <p>
              <a
                href="https://wa.me/918928323069"
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-link"
              >
                +91 89283-23069
              </a>
            </p>
          </div>
          <div className="info-card">
            <h3>Working Hours</h3>
            <p>Mon – Sat: 9:00 AM – 7:00 PM</p>
          </div>
        </div>

        {/* Form */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send us a message</h2>
          <label>
            Full Name *
            <input type="text" name="name" value={form.name} onChange={handleChange} required />
          </label>
          <label>
            Email
            <input type="email" name="email" value={form.email} onChange={handleChange} />
          </label>
          <label>
            Phone
            <input type="tel" name="phone" value={form.phone} onChange={handleChange} />
          </label>
          <label>
            Subject
            <input type="text" name="subject" value={form.subject} onChange={handleChange} />
          </label>
          <label>
            Message *
            <textarea name="message" rows="5" value={form.message} onChange={handleChange} required />
          </label>
          <button type="submit" className="btn-primary">Send via WhatsApp</button>
        </form>
      </section>

      {/* Map Section */}
      <section className="contact-map">
        <div className="contact-map-inner">
          <iframe
            title="LeoGard Pharma Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.836994!2d72.877655!3d19.076090!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c630b!2sMumbai%2C%20Maharashtra%2C%20India!5e0!3m2!1sen!2sin!4v1700000000000"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </section>
    </div>
  );
};

export default Contact;
