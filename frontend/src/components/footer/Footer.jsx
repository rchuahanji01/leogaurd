import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Company Info */}
        <div className="footer-about">
          <h2 className="footer-logo">LeoGard Pharmaceuticals</h2>
          <p>
            Leading Indian cosmeceutical, tricological, and nutraceutical company
            committed to enhancing beauty in a healthy way with science-backed solutions.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/about">About Us</a></li>
            <li><a href="/ProductDisplay">Products</a></li>
            <li><a href="/testimonials">Testimonials</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: leogardp@gmail.com</p>
          <p>Phone: +91 89283-23069</p>
          <p>Address: Mumbai, India</p>
        </div>

        {/* Social Links */}
        <div className="footer-social">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a href="#"><i className="fab fa-facebook"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-linkedin"></i></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        {/* <p>© {new Date().getFullYear()} LeoGard Pharmaceuticals. All Rights Reserved.</p> */}
      </div>
    </footer>
  );
};

export default Footer;
