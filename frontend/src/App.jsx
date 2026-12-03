import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import WhatsAppButton from "./components/WhatsAppButton/WhatsAppButton";
import Home from "./pages/home/Home";
import Aboutus from "./pages/about/Aboutus";
import Contact from "./pages/contacts/Contact";
import Login from "./pages/login/Login";
import Testimonial from "./pages/testimonials/Testimonial";
import ProductCatalogue from "./pages/catalogue/ProductCatalogue";
import ProductDetail from "./pages/productDetail/ProductDetail";
import "./App.css";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash]);
  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="app-shell">
        <Navbar />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<Aboutus />} />
            <Route path="/products" element={<ProductCatalogue />} />
            <Route path="/products/:slug" element={<ProductDetail />} />
            {/* Preserve legacy routes cleanly */}
            <Route path="/ProductDisplay" element={<ProductCatalogue />} />
            <Route path="/search" element={<ProductCatalogue />} />
            <Route path="/testimonials" element={<Testimonial />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <WhatsAppButton />
        <Footer />
      </div>
    </Router>
  );
}

export default App;
