import React from "react";
import { Link } from "react-router-dom";
import { FaWhatsapp, FaInstagram, FaLinkedinIn, FaFacebookF } from "react-icons/fa";
import { FiMail, FiPhone, FiMapPin, FiClock } from "react-icons/fi";
import Logo from "../../assets/logo-trimmed.png";
import { CATEGORY_DEFINITIONS } from "../../data/products";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="lg-footer">
      <div className="lg-container">
        <div className="lg-footer__grid">
          {/* Brand Column */}
          <div className="lg-footer__brand">
            <Link to="/" className="lg-footer__logo-wrap" aria-label="LeoGard Pharmaceuticals">
              <img
                src={Logo}
                alt="LeoGard Pharmaceuticals"
                className="lg-footer__logo"
                loading="lazy"
                width="148"
                height="48"
              />
            </Link>
            <p className="lg-footer__about">
              Leading Indian cosmeceutical, trichological, and nutraceutical company
              dedicated to science-backed skin and hair wellness formulations crafted
              with quality, innovation, and care.
            </p>
            <div className="lg-footer__socials" aria-label="Social links">
              <a
                href="https://wa.me/918928323069"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <FaWhatsapp aria-hidden="true" />
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn aria-hidden="true" />
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FaFacebookF aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Product Categories */}
          <div className="lg-footer__col">
            <h3 className="lg-footer__heading">Product Categories</h3>
            <ul className="lg-footer__list">
              {CATEGORY_DEFINITIONS.map((cat) => (
                <li key={cat.id}>
                  <Link to={`/products?category=${encodeURIComponent(cat.name)}`}>
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Navigation */}
          <div className="lg-footer__col">
            <h3 className="lg-footer__heading">Quick Links</h3>
            <ul className="lg-footer__list">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/products">Product Catalogue</Link>
              </li>
              <li>
                <Link to="/#expertise">Quality &amp; Expertise</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg-footer__col">
            <h3 className="lg-footer__heading">Contact Details</h3>
            <ul className="lg-footer__contact-list">
              <li>
                <FiMapPin aria-hidden="true" />
                <span>LeoGard Pharmaceuticals Pvt. Ltd., Mumbai, India</span>
              </li>
              <li>
                <FiMail aria-hidden="true" />
                <a href="mailto:leogardp@gmail.com">leogardp@gmail.com</a>
              </li>
              <li>
                <FiPhone aria-hidden="true" />
                <a href="tel:+918928323069">+91 89283-23069</a>
              </li>
              <li>
                <FiClock aria-hidden="true" />
                <span>Mon – Sat: 9:00 AM – 7:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="lg-footer__bottom">
          <p className="lg-footer__note">
            Prescription dermatology formulations are strictly for use under medical supervision.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
