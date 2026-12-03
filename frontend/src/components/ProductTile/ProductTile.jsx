import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiAlertCircle } from "react-icons/fi";
import "./ProductTile.css";

const ProductTile = ({ product }) => {
  return (
    <article className={`lg-product-card ${product.isPrescription ? "lg-product-card--rx" : ""}`}>
      <Link
        to={`/products/${product.slug}`}
        className="lg-product-card__media"
        aria-label={`View details for ${product.name}`}
      >
        <img
          src={product.mainImage}
          alt={product.name}
          loading="lazy"
          decoding="async"
          width="640"
          height="426"
        />
        <div className="lg-product-card__top-badges">
          <span
            className={`lg-badge ${product.isPrescription ? "lg-badge--rx" : ""}`}
          >
            {product.isPrescription && <FiAlertCircle aria-hidden="true" />}
            {product.category}
          </span>
          {product.packagingSize && (
            <span className="lg-product-card__size">{product.packagingSize}</span>
          )}
        </div>
      </Link>

      <div className="lg-product-card__body">
        <h3 className="lg-product-card__title">
          <Link to={`/products/${product.slug}`}>{product.name}</Link>
        </h3>

        <p className="lg-product-card__desc">{product.shortDescription}</p>

        {product.isPrescription && (
          <p className="lg-product-card__rx-note">
            Rx formulation — use strictly as directed by a dermatologist.
          </p>
        )}

        <div className="lg-product-card__footer">
          <Link to={`/products/${product.slug}`} className="lg-product-card__cta">
            View Details <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ProductTile;
