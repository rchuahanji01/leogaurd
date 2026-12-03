import React, { useMemo, useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { FiSearch, FiX, FiSliders, FiAlertCircle } from "react-icons/fi";
import {
  CATEGORY_DEFINITIONS,
  getVisibleProducts,
  matchesCategory,
  normalizeCategoryName,
} from "../../data/products";
import ProductTile from "../../components/ProductTile/ProductTile";
import "./ProductCatalogue.css";

const PAGE_SIZE = 12;

const ProductCatalogue = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = normalizeCategoryName(
    searchParams.get("category") || "All"
  );
  const initialQuery = searchParams.get("q") || searchParams.get("query") || "";

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState("featured");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Sync state when URL params change (e.g., clicking a category in Navbar/Footer)
  useEffect(() => {
    const catParam = normalizeCategoryName(searchParams.get("category") || "All");
    const qParam = searchParams.get("q") || searchParams.get("query") || "";
    setSelectedCategory(catParam);
    setSearchQuery(qParam);
    setVisibleCount(PAGE_SIZE);
  }, [searchParams]);

  const allProducts = useMemo(() => getVisibleProducts(), []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    let list = allProducts.filter((p) => {
      if (!matchesCategory(p, selectedCategory)) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.ingredients.some((ing) => ing.toLowerCase().includes(q)) ||
        p.benefits.some((b) => b.toLowerCase().includes(q))
      );
    });

    if (sortBy === "name-asc") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "name-desc") {
      list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === "category") {
      list = [...list].sort((a, b) => a.category.localeCompare(b.category));
    } else {
      list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return list;
  }, [allProducts, selectedCategory, searchQuery, sortBy]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  const updateCategory = (cat) => {
    const next = new URLSearchParams(searchParams);
    if (cat === "All") {
      next.delete("category");
    } else {
      next.set("category", cat);
    }
    setSearchParams(next, { replace: true });
  };

  const updateSearch = (val) => {
    setSearchQuery(val);
    const next = new URLSearchParams(searchParams);
    if (val.trim()) {
      next.set("q", val);
    } else {
      next.delete("q");
      next.delete("query");
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
    setSortBy("featured");
    setVisibleCount(PAGE_SIZE);
    setSearchParams({}, { replace: true });
  };

  const activeCategoryDef = CATEGORY_DEFINITIONS.find(
    (c) => c.name === selectedCategory
  );

  return (
    <div className="lg-catalogue">
      {/* Header */}
      <section className="lg-page-hero">
        <div className="lg-container">
          <span className="lg-eyebrow">Product Portfolio</span>
          <h1 className="lg-heading">
            {selectedCategory === "All"
              ? "LeoGard Product Catalogue"
              : selectedCategory}
          </h1>
          <p className="lg-lead">
            {activeCategoryDef
              ? activeCategoryDef.description
              : "Explore our verified dermatological skincare, trichological haircare, sun protection, body care, and nutraceutical formulations."}
          </p>
        </div>
      </section>

      <section className="lg-section lg-section--white">
        <div className="lg-container">
          {/* Controls Bar: Search + Sort */}
          <div className="lg-cat-controls">
            <div className="lg-cat-search">
              <FiSearch className="lg-cat-search__icon" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => updateSearch(e.target.value)}
                placeholder="Search by product name, active ingredient, or concern..."
                aria-label="Search product catalogue"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="lg-cat-search__clear"
                  aria-label="Clear search"
                  onClick={() => updateSearch("")}
                >
                  <FiX aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="lg-cat-sort">
              <FiSliders aria-hidden="true" />
              <label htmlFor="catalogue-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="catalogue-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Sort: Featured</option>
                <option value="name-asc">Name: A to Z</option>
                <option value="name-desc">Name: Z to A</option>
                <option value="category">Category</option>
              </select>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="lg-cat-pills" role="tablist" aria-label="Product categories">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "All"}
              className={`lg-cat-pill ${selectedCategory === "All" ? "is-active" : ""}`}
              onClick={() => updateCategory("All")}
            >
              All Products ({allProducts.length})
            </button>

            {CATEGORY_DEFINITIONS.map((cat) => {
              const count = allProducts.filter((p) =>
                matchesCategory(p, cat.name)
              ).length;
              return (
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat.name}
                  key={cat.id}
                  className={`lg-cat-pill ${
                    selectedCategory === cat.name ? "is-active" : ""
                  } ${cat.isPrescriptionCategory ? "lg-cat-pill--rx" : ""}`}
                  onClick={() => updateCategory(cat.name)}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>

          {/* Rx Disclaimer Banner when viewing Prescription Dermatology */}
          {selectedCategory === "Prescription Dermatology" && (
            <div className="lg-rx-disclaimer lg-cat-rx-banner" role="note">
              <strong>
                <FiAlertCircle aria-hidden="true" /> Prescription Pharmaceutical Notice
              </strong>
              The formulations listed under Prescription Dermatology are
              pharmaceutical products intended strictly for use under the
              supervision and prescription of a registered dermatologist or
              medical practitioner. They are not consumer cosmetic products.
            </div>
          )}

          {/* Result Count */}
          <div className="lg-cat-meta">
            <p>
              Showing <strong>{displayedProducts.length}</strong> of{" "}
              <strong>{filteredProducts.length}</strong> verified formulation
              {filteredProducts.length !== 1 ? "s" : ""}
              {searchQuery.trim() ? ` matching “${searchQuery.trim()}”` : ""}
            </p>
            {(selectedCategory !== "All" || searchQuery.trim()) && (
              <button
                type="button"
                className="lg-cat-reset-link"
                onClick={resetFilters}
              >
                Reset filters
              </button>
            )}
          </div>

          {/* Grid or Empty State */}
          {filteredProducts.length === 0 ? (
            <div className="lg-empty-state">
              <h2>No matching products found</h2>
              <p>
                We couldn’t find any products matching your current search or
                category filter. Try clearing your filters or searching by a
                key ingredient such as Niacinamide, Vitamin C, or Biotin.
              </p>
              <div className="lg-empty-state__actions">
                <button
                  type="button"
                  className="lg-btn lg-btn--primary"
                  onClick={resetFilters}
                >
                  Show All Products
                </button>
                <Link to="/contact" className="lg-btn lg-btn--outline">
                  Ask Our Team
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div className="lg-catalogue-grid">
                {displayedProducts.map((product) => (
                  <ProductTile key={product.id} product={product} />
                ))}
              </div>

              {hasMore && (
                <div className="lg-cat-loadmore">
                  <button
                    type="button"
                    className="lg-btn lg-btn--outline"
                    onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  >
                    Load More Products ({filteredProducts.length - visibleCount}{" "}
                    remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default ProductCatalogue;
