import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import "./App.css";
import Home from "./pages/home/Home";
import Aboutus from "./pages/about/Aboutus";
import Contact from "./pages/contacts/Contact";
import Login from "./pages/login/Login";
import ProductDisplay from "./products/ProductDisplay";
import WhatsAppButton from "./components/WhatsAppButton/WhatsAppButton";
import SearchResults from "./components/SearchResults/SearchResults";
import Testimonial from "./pages/testimonials/Testimonial";
function App() {
  return (
    <Router>
      <MainLayout />
    </Router>
  );
}

function MainLayout() {
  const location = useLocation();

  // For now — no admin panel, so always show Navbar/Footer
  const isAdminRoute = false;

  return (
    <>
      {!isAdminRoute && <Navbar />}

      <Routes>
        {/* 🌐 Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Aboutus />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/ProductDisplay" element={<ProductDisplay />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/testimonials" element={<Testimonial />} />
        {/* 🚫 Redirect invalid paths */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {!isAdminRoute && <WhatsAppButton />}
      {!isAdminRoute && <Footer />}
    </>
  );
}

export default App;
