import React, { useState, useEffect, useRef, useCallback } from "react";
import { NavLink, Link, useNavigate, useLocation } from "react-router-dom";
import { FiSearch, FiChevronDown, FiMenu, FiX, FiArrowRight } from "react-icons/fi";
import Logo from "../../assets/logo-trimmed.png";
import { CATEGORY_DEFINITIONS, getVisibleProducts } from "../../data/products";
import "./Navbar.css";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const navigate = useNavigate();
  const location = useLocation();
  const dropdownRef = useRef(null);
  const searchRef = useRef(null);
  const searchInputRef = useRef(null);

  // Refs for modern-web-guidance navigation-drawer (<dialog> + scroll-snap)
  const drawerRef = useRef(null);
  const scrollerRef = useRef(null);
  const sheetRef = useRef(null);

  const visibleProducts = getVisibleProducts();

  // Subtle elevation on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown & search on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchOpen(false);
        setSuggestions([]);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close overlays on route change
  useEffect(() => {
    setDropdownOpen(false);
    setSearchOpen(false);
    setSuggestions([]);
  }, [location.pathname, location.search]);

  // Open mobile navigation drawer (following modern-web-guidance navigation-drawer)
  const openDrawer = useCallback(async () => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller || drawer.open) return;

    drawer.showModal();

    if (!CSS.supports("scroll-initial-target", "nearest")) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: "instant" });
      await new Promise((r) =>
        requestAnimationFrame(() => requestAnimationFrame(r))
      );
    }

    scroller.scrollTo({ left: 0, behavior: "auto" });
  }, []);

  const closeDrawer = useCallback(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller || !drawer.open) return;
    scroller.scrollTo({ left: scroller.offsetWidth, behavior: "auto" });
  }, []);

  // IntersectionObserver + fallback scroll listener for navigation drawer
  useEffect(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!drawer || !scroller || !sheet) return;

    const visibleThreshold = Math.min(1 / Math.max(window.innerWidth, 320), 0.05);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold && drawer.open) {
          drawer.close();
          setDrawerOpen(false);
        }
        if (entry.intersectionRatio === 1) {
          setDrawerOpen(true);
        }
      },
      { root: drawer, threshold: [visibleThreshold, 1] }
    );
    observer.observe(sheet);

    const handleCancel = (event) => {
      if (event.cancelable) {
        event.preventDefault();
        closeDrawer();
      }
    };

    const handleBackdropClick = (event) => {
      if (!sheet.contains(event.target)) {
        closeDrawer();
      }
    };

    drawer.addEventListener("cancel", handleCancel);
    drawer.addEventListener("click", handleBackdropClick);

    let scrollHandler = null;
    if (!CSS.supports("animation-timeline: scroll()")) {
      scrollHandler = () => {
        const width = sheet.offsetWidth || 1;
        const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / width));
        drawer.style.setProperty("--drawer-backdrop", String(ratio));
      };
      scroller.addEventListener("scroll", scrollHandler, { passive: true });
    }

    return () => {
      observer.disconnect();
      drawer.removeEventListener("cancel", handleCancel);
      drawer.removeEventListener("click", handleBackdropClick);
      if (scrollHandler) {
        scroller.removeEventListener("scroll", scrollHandler);
      }
    };
  }, [closeDrawer]);

  // Navigate to category in catalogue
  const handleCategorySelect = (categoryName) => {
    localStorage.setItem("selectedCategory", categoryName);
    window.dispatchEvent(new CustomEvent("categoryChange", { detail: categoryName }));
    navigate(`/products?category=${encodeURIComponent(categoryName)}`);
    setDropdownOpen(false);
    closeDrawer();
  };

  // Navigate to Our Expertise section on homepage
  const handleExpertiseClick = (e) => {
    e.preventDefault();
    closeDrawer();
    if (location.pathname === "/") {
      const el = document.getElementById("expertise");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/#expertise");
    }
  };

  // Search logic
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (!value.trim()) {
      setSuggestions([]);
      return;
    }
    const q = value.toLowerCase();
    const matches = visibleProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.ingredients.some((ing) => ing.toLowerCase().includes(q))
    );
    setSuggestions(matches.slice(0, 5));
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    navigate(`/products?q=${encodeURIComponent(searchTerm.trim())}`);
    setSearchTerm("");
    setSuggestions([]);
    setSearchOpen(false);
    closeDrawer();
  };

  return (
    <>
      <header className={`lg-nav ${scrolled ? "lg-nav--scrolled" : ""}`}>
        <div className="lg-container lg-nav__inner">
          {/* Brand Logo */}
          <Link to="/" className="lg-nav__brand" aria-label="LeoGard Pharmaceuticals Home">
            <img
              src={Logo}
              alt="LeoGard Pharmaceuticals"
              className="lg-nav__logo"
              width="140"
              height="46"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="lg-nav__links" aria-label="Primary navigation">
            <NavLink to="/" end className="lg-nav__link">
              Home
            </NavLink>
            <NavLink to="/about" className="lg-nav__link">
              About Us
            </NavLink>
            <NavLink to="/products" className="lg-nav__link">
              Products
            </NavLink>

            {/* Categories Dropdown */}
            <div
              className="lg-nav__dropdown"
              ref={dropdownRef}
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                className={`lg-nav__link lg-nav__drop-btn ${dropdownOpen ? "is-open" : ""}`}
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
                onClick={() => setDropdownOpen((prev) => !prev)}
              >
                Categories <FiChevronDown className="lg-nav__chevron" aria-hidden="true" />
              </button>

              {dropdownOpen && (
                <div className="lg-nav__mega" role="menu">
                  <div className="lg-nav__mega-grid">
                    {CATEGORY_DEFINITIONS.map((cat) => (
                      <button
                        type="button"
                        key={cat.id}
                        role="menuitem"
                        className={`lg-nav__mega-item ${
                          cat.isPrescriptionCategory ? "lg-nav__mega-item--rx" : ""
                        }`}
                        onClick={() => handleCategorySelect(cat.name)}
                      >
                        <span className="lg-nav__mega-title">{cat.name}</span>
                        <span className="lg-nav__mega-sub">{cat.tagline}</span>
                      </button>
                    ))}
                  </div>
                  <div className="lg-nav__mega-footer">
                    <Link
                      to="/products"
                      className="lg-nav__mega-all"
                      onClick={() => setDropdownOpen(false)}
                    >
                      Explore Full Catalogue <FiArrowRight aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <a href="/#expertise" onClick={handleExpertiseClick} className="lg-nav__link">
              Our Expertise
            </a>
            <NavLink to="/contact" className="lg-nav__link">
              Contact Us
            </NavLink>
          </nav>

          {/* Actions: Search + CTA + Mobile Menu Trigger */}
          <div className="lg-nav__actions">
            <div className="lg-nav__search" ref={searchRef}>
              <button
                type="button"
                className="lg-nav__icon-btn"
                aria-label="Search products"
                aria-expanded={searchOpen}
                onClick={() => {
                  setSearchOpen((prev) => !prev);
                  setTimeout(() => searchInputRef.current?.focus(), 60);
                }}
              >
                <FiSearch aria-hidden="true" />
              </button>

              {searchOpen && (
                <div className="lg-nav__search-popover">
                  <form onSubmit={handleSearchSubmit} className="lg-nav__search-form">
                    <FiSearch className="lg-nav__search-icon" aria-hidden="true" />
                    <input
                      ref={searchInputRef}
                      type="search"
                      placeholder="Search by product, ingredient, or concern..."
                      value={searchTerm}
                      onChange={handleSearchChange}
                      aria-label="Search products"
                    />
                  </form>

                  {suggestions.length > 0 && (
                    <ul className="lg-nav__suggestions" role="listbox">
                      {suggestions.map((item) => (
                        <li key={item.id}>
                          <Link
                            to={`/products/${item.slug}`}
                            className="lg-nav__suggestion-item"
                            onClick={() => {
                              setSearchOpen(false);
                              setSearchTerm("");
                              setSuggestions([]);
                            }}
                          >
                            <img
                              src={item.mainImage}
                              alt=""
                              className="lg-nav__suggestion-thumb"
                              fetchPriority="low"
                              loading="lazy"
                              width="44"
                              height="32"
                            />
                            <div>
                              <span className="lg-nav__suggestion-name">{item.name}</span>
                              <span className="lg-nav__suggestion-cat">{item.category}</span>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>

            <Link to="/products" className="lg-btn lg-btn--primary lg-btn--sm lg-nav__cta">
              Explore Products
            </Link>

            <button
              type="button"
              className="lg-nav__menu-btn"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              onClick={openDrawer}
            >
              <FiMenu aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer (<dialog> with scroll-snap per modern-web-guidance) */}
      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        className="lg-drawer"
        aria-label="Mobile navigation drawer"
      >
        <div ref={scrollerRef} className="lg-drawer__scroller">
          <nav ref={sheetRef} className="lg-drawer__sheet" aria-label="Mobile navigation">
            <div className="lg-drawer__head">
              <Link to="/" onClick={closeDrawer} aria-label="LeoGard Home">
                <img src={Logo} alt="LeoGard" className="lg-drawer__logo" width="120" height="40" />
              </Link>
              <button
                type="button"
                className="lg-drawer__close"
                aria-label="Close menu"
                autoFocus
                onClick={closeDrawer}
              >
                <FiX aria-hidden="true" />
              </button>
            </div>

            <div className="lg-drawer__body">
              <form onSubmit={handleSearchSubmit} className="lg-drawer__search">
                <FiSearch aria-hidden="true" />
                <input
                  type="search"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={handleSearchChange}
                  aria-label="Search products"
                />
              </form>

              <ul className="lg-drawer__links">
                <li>
                  <NavLink to="/" end onClick={closeDrawer}>
                    Home
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/about" onClick={closeDrawer}>
                    About Us
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/products" onClick={closeDrawer}>
                    Products
                  </NavLink>
                </li>
                <li>
                  <a href="/#expertise" onClick={handleExpertiseClick}>
                    Our Expertise
                  </a>
                </li>
                <li>
                  <NavLink to="/contact" onClick={closeDrawer}>
                    Contact Us
                  </NavLink>
                </li>
              </ul>

              <div className="lg-drawer__cats">
                <p className="lg-drawer__cats-label">Categories</p>
                <div className="lg-drawer__cats-grid">
                  {CATEGORY_DEFINITIONS.map((cat) => (
                    <button
                      type="button"
                      key={cat.id}
                      className="lg-drawer__cat-pill"
                      onClick={() => handleCategorySelect(cat.name)}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
};

export default Navbar;
