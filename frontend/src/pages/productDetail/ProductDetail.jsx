import React, { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import {
  FiArrowLeft,
  FiCheck,
  FiMaximize2,
  FiX,
  FiAlertCircle,
  FiPackage,
  FiBookOpen,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { getProductBySlug, getRelatedProducts } from "../../data/products";
import ProductTile from "../../components/ProductTile/ProductTile";
import "./ProductDetail.css";

const ProductDetail = () => {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const [activeIndex, setActiveIndex] = useState(0);
  const zoomDialogRef = useRef(null);

  useEffect(() => {
    setActiveIndex(0);
  }, [slug]);

  // Fallback light-dismiss for browsers without <dialog closedby="any"> (Safari)
  // per modern-web-guidance light-dismiss-a-dialog
  useEffect(() => {
    const dialog = zoomDialogRef.current;
    if (!dialog) return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const handleClick = (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        dialog.close();
      }
    };

    dialog.addEventListener("click", handleClick);
    return () => dialog.removeEventListener("click", handleClick);
  }, [product]);

  if (!product) {
    return (
      <section className="lg-section lg-section--white">
        <div className="lg-container lg-not-found">
          <span className="lg-eyebrow">Product Not Found</span>
          <h1 className="lg-heading">We couldn’t find that product.</h1>
          <p className="lg-lead">
            The product you requested may have moved or its link may be
            incorrect. Browse our complete verified catalogue below.
          </p>
          <Link to="/products" className="lg-btn lg-btn--primary">
            <FiArrowLeft aria-hidden="true" /> Back to Product Catalogue
          </Link>
        </div>
      </section>
    );
  }

  const gallery =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : [{ src: product.mainImage, alt: product.name }];
  const activeMedia = gallery[activeIndex] || gallery[0];
  const related = getRelatedProducts(product, 3);

  const whatsappText = encodeURIComponent(
    `Hello LeoGard Pharmaceuticals! I would like to enquire about ${product.name}${
      product.packagingSize ? ` (${product.packagingSize})` : ""
    }.`
  );

  return (
    <div className="lg-detail-page">
      {/* Breadcrumb */}
      <div className="lg-breadcrumb-bar">
        <div className="lg-container">
          <nav aria-label="Breadcrumb" className="lg-breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/products">Products</Link>
            <span aria-hidden="true">/</span>
            <Link to={`/products?category=${encodeURIComponent(product.category)}`}>
              {product.category}
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Main Product Showcase */}
      <section className="lg-section lg-section--white lg-detail-main">
        <div className="lg-container lg-detail-grid">
          {/* Gallery Column */}
          <div className="lg-detail-gallery">
            <div className="lg-detail-stage">
              <img
                src={activeMedia.src}
                alt={activeMedia.alt || product.name}
                fetchPriority="high"
                width="1280"
                height="853"
              />
              <button
                type="button"
                className="lg-detail-zoom-btn"
                aria-label={`Zoom image of ${product.name}`}
                onClick={() => zoomDialogRef.current?.showModal()}
              >
                <FiMaximize2 aria-hidden="true" /> Zoom Packaging
              </button>
            </div>

            {gallery.length > 1 && (
              <div className="lg-detail-thumbs" role="group" aria-label="Product gallery">
                {gallery.map((item, idx) => (
                  <button
                    type="button"
                    key={idx}
                    className={`lg-detail-thumb ${idx === activeIndex ? "is-active" : ""}`}
                    aria-label={`View image ${idx + 1} of ${product.name}`}
                    aria-pressed={idx === activeIndex}
                    onClick={() => setActiveIndex(idx)}
                  >
                    <img src={item.src} alt="" loading="lazy" width="120" height="80" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Information Column */}
          <div className="lg-detail-info">
            <div className="lg-detail-badges">
              <span
                className={`lg-badge ${product.isPrescription ? "lg-badge--rx" : ""}`}
              >
                {product.isPrescription && <FiAlertCircle aria-hidden="true" />}
                {product.category}
              </span>
              {product.packagingSize && (
                <span className="lg-detail-size">
                  <FiPackage aria-hidden="true" /> {product.packagingSize}
                </span>
              )}
            </div>

            <h1 className="lg-detail-title">{product.name}</h1>

            {product.isPrescription && product.medicalDisclaimer && (
              <div className="lg-rx-disclaimer" role="note">
                <strong>Medical &amp; Prescription Disclaimer</strong>
                {product.medicalDisclaimer}
              </div>
            )}

            <p className="lg-detail-desc">{product.description}</p>

            {/* Key Ingredients */}
            {product.ingredients?.length > 0 && (
              <div className="lg-detail-block">
                <h2>Key Ingredients</h2>
                <ul className="lg-ingredient-pills">
                  {product.ingredients.map((ing) => (
                    <li key={ing}>{ing}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Benefits */}
            {product.benefits?.length > 0 && (
              <div className="lg-detail-block">
                <h2>Key Benefits</h2>
                <ul className="lg-benefits-list">
                  {product.benefits.map((benefit) => (
                    <li key={benefit}>
                      <FiCheck aria-hidden="true" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Directions & Storage */}
            {(product.directions || product.storage) && (
              <div className="lg-detail-block lg-detail-usage">
                <h2>
                  <FiBookOpen aria-hidden="true" /> Directions for Use
                </h2>
                {product.directions && <p>{product.directions}</p>}
                {product.storage && (
                  <p className="lg-detail-storage">
                    <strong>Storage:</strong> {product.storage}
                  </p>
                )}
              </div>
            )}

            {/* Actions */}
            <div className="lg-detail-actions">
              <a
                href={`https://wa.me/918928323069?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="lg-btn lg-btn--primary"
              >
                <FaWhatsapp aria-hidden="true" /> Enquire About This Product
              </a>
              <Link to="/contact" className="lg-btn lg-btn--outline">
                Distribution Enquiry
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="lg-section lg-section--sage">
          <div className="lg-container">
            <div className="lg-section-head">
              <div>
                <span className="lg-eyebrow">You May Also Explore</span>
                <h2 className="lg-heading">Related Formulations</h2>
              </div>
              <Link
                to={`/products?category=${encodeURIComponent(product.category)}`}
                className="lg-btn lg-btn--outline"
              >
                More in {product.category}
              </Link>
            </div>

            <div className="lg-related-grid">
              {related.map((item) => (
                <ProductTile key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Lightbox Zoom Modal (<dialog closedby="any"> per modern-web-guidance) */}
      <dialog
        ref={zoomDialogRef}
        className="lg-zoom-dialog"
        aria-label={`${product.name} packaging preview`}
        {...{ closedby: "any" }}
      >
        <div className="lg-zoom-dialog__inner">
          <button
            type="button"
            className="lg-zoom-dialog__close"
            aria-label="Close image preview"
            onClick={() => zoomDialogRef.current?.close()}
          >
            <FiX aria-hidden="true" />
          </button>
          <img
            src={activeMedia.src}
            alt={activeMedia.alt || product.name}
            className="lg-zoom-dialog__img"
          />
          <p className="lg-zoom-dialog__caption">
            {product.name}
            {product.packagingSize ? ` — ${product.packagingSize}` : ""}
          </p>
        </div>
      </dialog>
    </div>
  );
};

export default ProductDetail;
