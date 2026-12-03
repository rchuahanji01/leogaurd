import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FiArrowRight,
  FiShield,
  FiAward,
  FiLayers,
  FiHeart,
  FiMail,
  FiPhone,
  FiMapPin,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import {
  CATEGORY_DEFINITIONS,
  getFeaturedProducts,
  getVisibleProducts,
  matchesCategory,
} from "../../data/products";
import ProductTile from "../../components/ProductTile/ProductTile";
import HeroPrimary from "../../assets/catalog/pellegard-c-vitamin-c-serum.jpg";
import HeroSecondaryA from "../../assets/catalog/solagard-nanogel-spf-50.jpg";
import HeroSecondaryB from "../../assets/catalog/keraleo-hair-mask.jpg";
import AboutImg from "../../assets/catalog/beyoshade-moist-hydra-soothing-gel-jar.jpg";
import "./Home.css";

const EXPERTISE_PILLARS = [
  {
    icon: FiLayers,
    title: "Formulation Development",
    description:
      "Science-backed cosmeceutical, trichological, and nutraceutical formulations built around clinically recognized actives.",
  },
  {
    icon: FiShield,
    title: "Quality Standards",
    description:
      "Manufactured in ISO and GMP-certified units following strict quality protocols for purity, stability, and safety.",
  },
  {
    icon: FiAward,
    title: "Innovation & Research",
    description:
      "Pioneers in glutathione-based supplements, microencapsulated sun protection, and targeted dermatology solutions.",
  },
  {
    icon: FiHeart,
    title: "Dermatological Expertise",
    description:
      "Developed with dermatologists, trichologists, and wellness specialists to address real skin and hair concerns.",
  },
];

const Home = () => {
  const location = useLocation();
  const featuredProducts = getFeaturedProducts();
  const allProducts = getVisibleProducts();
  const consumerCategories = CATEGORY_DEFINITIONS.filter(
    (c) => !c.isPrescriptionCategory
  );
  const rxCategory = CATEGORY_DEFINITIONS.find((c) => c.isPrescriptionCategory);

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: "smooth" }), 80);
      }
    }
  }, [location.hash]);

  return (
    <div className="lg-home">
      {/* B. Hero Section */}
      <section className="lg-hero">
        <div className="lg-container lg-hero__grid">
          <div className="lg-hero__copy">
            <span className="lg-eyebrow">LeoGard Pharmaceuticals</span>
            <h1 className="lg-hero__title">
              Science Meets Skin &amp; Hair Wellness.
            </h1>
            <p className="lg-hero__subtitle">
              Discover science-driven skincare, haircare, and wellness solutions
              developed with a commitment to quality, innovation, and care.
            </p>

            <div className="lg-hero__actions">
              <Link to="/products" className="lg-btn lg-btn--primary">
                Explore Products <FiArrowRight aria-hidden="true" />
              </Link>
              <Link to="/about" className="lg-btn lg-btn--outline">
                About LeoGard
              </Link>
            </div>

            <div className="lg-hero__metrics" aria-label="Company highlights">
              <div className="lg-hero__metric">
                <strong>20+ States</strong>
                <span>Nationwide Distribution</span>
              </div>
              <div className="lg-hero__metric">
                <strong>ISO &amp; GMP</strong>
                <span>Certified Manufacturing</span>
              </div>
              <div className="lg-hero__metric">
                <strong>50,000+</strong>
                <span>Happy Customers</span>
              </div>
            </div>
          </div>

          <div className="lg-hero__visual">
            <div className="lg-hero__frame-main">
              {/* LCP image: fetchPriority="high", no loading="lazy" per modern-web-guidance */}
              <img
                src={HeroPrimary}
                alt="Pellegard-C Vitamin C Skin Lightening and Brightening Serum 30ml"
                fetchPriority="high"
                width="1280"
                height="853"
              />
              <div className="lg-hero__caption">
                <span>Featured Formulation</span>
                <strong>Pellegard-C Vitamin C Serum</strong>
              </div>
            </div>

            <div className="lg-hero__frame-row">
              <Link to="/products/solagard-nanogel-spf-50" className="lg-hero__mini">
                <img
                  src={HeroSecondaryA}
                  alt="Solagard Nanogel SPF 50+ Broad Spectrum Sunscreen"
                  width="640"
                  height="426"
                />
                <span>Solagard SPF 50+</span>
              </Link>
              <Link to="/products/keraleo-hair-mask" className="lg-hero__mini">
                <img
                  src={HeroSecondaryB}
                  alt="Keraleo Hair Mask with Plant Keratin"
                  width="640"
                  height="426"
                />
                <span>Keraleo Hair Mask</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* C. Product Categories */}
      <section className="lg-section lg-section--white" id="categories">
        <div className="lg-container">
          <div className="lg-section-head">
            <div>
              <span className="lg-eyebrow">Portfolio</span>
              <h2 className="lg-heading">Product Categories</h2>
              <p className="lg-lead">
                Targeted dermatological, trichological, and nutraceutical ranges
                crafted for everyday skin and hair health.
              </p>
            </div>
            <Link to="/products" className="lg-btn lg-btn--outline">
              View All Products <FiArrowRight aria-hidden="true" />
            </Link>
          </div>

          <div className="lg-cat-grid">
            {consumerCategories.map((cat) => {
              const count = allProducts.filter((p) =>
                matchesCategory(p, cat.name)
              ).length;
              return (
                <Link
                  key={cat.id}
                  to={`/products?category=${encodeURIComponent(cat.name)}`}
                  className="lg-cat-card"
                >
                  <div className="lg-cat-card__img">
                    <img
                      src={cat.image}
                      alt={`${cat.name} products by LeoGard`}
                      loading="lazy"
                      decoding="async"
                      width="640"
                      height="426"
                    />
                  </div>
                  <div className="lg-cat-card__body">
                    <div className="lg-cat-card__head">
                      <h3>{cat.name}</h3>
                      <span className="lg-cat-card__count">{count}</span>
                    </div>
                    <p>{cat.tagline}</p>
                  </div>
                </Link>
              );
            })}
          </div>

          {rxCategory && (
            <div className="lg-rx-strip">
              <div>
                <span className="lg-badge lg-badge--rx">Rx Pharmaceutical Range</span>
                <h3>Prescription Dermatology &amp; Trichology</h3>
                <p>
                  Dedicated prescription formulations intended strictly for use
                  under the supervision of a dermatologist or registered medical
                  practitioner.
                </p>
              </div>
              <Link
                to={`/products?category=${encodeURIComponent(rxCategory.name)}`}
                className="lg-btn lg-btn--outline"
              >
                View Rx Formulations <FiArrowRight aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* D. Featured Products */}
      <section className="lg-section lg-section--sage" id="featured">
        <div className="lg-container">
          <div className="lg-section-head">
            <div>
              <span className="lg-eyebrow">Signature Formulations</span>
              <h2 className="lg-heading">Featured Products</h2>
              <p className="lg-lead">
                Explore our most-requested cosmeceutical, sun protection,
                haircare, and antioxidant nutraceutical formulations.
              </p>
            </div>
            <Link to="/products" className="lg-btn lg-btn--primary">
              Browse Full Catalogue <FiArrowRight aria-hidden="true" />
            </Link>
          </div>

          <div className="lg-products-grid">
            {featuredProducts.map((product) => (
              <ProductTile key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* G. About LeoGard */}
      <section className="lg-section lg-section--white" id="about-leogard">
        <div className="lg-container lg-about-split">
          <div className="lg-about-split__media">
            <img
              src={AboutImg}
              alt="LeoGard Pharmaceuticals dermatological skincare"
              loading="lazy"
              decoding="async"
              width="720"
              height="600"
            />
          </div>

          <div className="lg-about-split__content">
            <span className="lg-eyebrow">About LeoGard</span>
            <h2 className="lg-heading">
              Redefining Skin &amp; Hair Wellness Through Science and Care
            </h2>
            <p className="lg-about-split__text">
              LeoGard Pharmaceuticals Pvt. Ltd. is a leading Indian
              cosmeceutical, trichological, and nutraceutical company recognized
              as a pioneer in glutathione-based supplements, dermatological
              skincare, and hair therapy solutions.
            </p>
            <p className="lg-about-split__text">
              Backed by dermatologists, formulation specialists, and decades of
              pharmaceutical expertise, every LeoGard product is created with a
              focus on safety, formulation integrity, and meaningful everyday
              care.
            </p>

            <div className="lg-about-split__actions">
              <Link to="/about" className="lg-btn lg-btn--primary">
                Our Story &amp; Vision <FiArrowRight aria-hidden="true" />
              </Link>
              <Link to="/contact" className="lg-btn lg-btn--outline">
                Partner With Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* H. Quality & Innovation (Our Expertise) */}
      <section className="lg-section lg-section--sand" id="expertise">
        <div className="lg-container">
          <div className="lg-section-head">
            <div>
              <span className="lg-eyebrow">Our Expertise</span>
              <h2 className="lg-heading">Quality &amp; Innovation</h2>
              <p className="lg-lead">
                From active ingredient selection to certified manufacturing,
                every step is guided by pharmaceutical rigor and dermatological
                care.
              </p>
            </div>
          </div>

          <div className="lg-pillars-grid">
            {EXPERTISE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div className="lg-pillar-card" key={pillar.title}>
                  <div className="lg-pillar-card__icon">
                    <Icon aria-hidden="true" />
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* I. Contact CTA Section */}
      <section className="lg-section lg-section--sage" id="contact-cta">
        <div className="lg-container">
          <div className="lg-contact-band">
            <div className="lg-contact-band__copy">
              <span className="lg-eyebrow">Connect With Us</span>
              <h2 className="lg-heading">
                Product Enquiries &amp; Distribution Partnerships
              </h2>
              <p className="lg-lead">
                Have questions about our dermatology, haircare, or nutraceutical
                portfolio? Reach our Mumbai team directly via WhatsApp or our
                contact form.
              </p>

              <div className="lg-contact-band__actions">
                <Link to="/contact" className="lg-btn lg-btn--primary">
                  Contact LeoGard <FiArrowRight aria-hidden="true" />
                </Link>
                <a
                  href="https://wa.me/918928323069?text=Hello%20LeoGard%20Pharmaceuticals!%20I%20would%20like%20to%20enquire%20about%20your%20products."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lg-btn lg-btn--ghost"
                >
                  <FaWhatsapp aria-hidden="true" /> Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="lg-contact-band__details">
              <div className="lg-contact-item">
                <FiMapPin aria-hidden="true" />
                <div>
                  <strong>Head Office</strong>
                  <span>LeoGard Pharmaceuticals, Mumbai, India</span>
                </div>
              </div>
              <div className="lg-contact-item">
                <FiPhone aria-hidden="true" />
                <div>
                  <strong>Phone &amp; WhatsApp</strong>
                  <a href="tel:+918928323069">+91 89283-23069</a>
                </div>
              </div>
              <div className="lg-contact-item">
                <FiMail aria-hidden="true" />
                <div>
                  <strong>Email</strong>
                  <a href="mailto:leogardp@gmail.com">leogardp@gmail.com</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
