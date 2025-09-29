// src/Root.jsx
import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import AOS from "aos";
import { HelmetProvider } from "react-helmet-async";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import App from "./App";
import About from "./pages/About";
import Mission from "./pages/Mission";
import ServicesPage from "./pages/ServicesPage";
import ProductDetail from "./pages/ProductDetail";
import BlogAndFAQ from "./pages/BlogAndFAQ";
import VisualJourney from "./pages/VisualJourney";
import Contact from "./pages/Contact";
import { AnimatePresence } from "framer-motion";

export default function Root() {
  const location = useLocation(); // ✅ Get location from React Router

  useEffect(() => {
    AOS.init({ duration: 700, once: true, offset: 80 });
  }, []);

  return (
    <HelmetProvider>
      <AnimatePresence mode="wait">
        <Navbar />
        <main>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<App />} />
            <Route path="/about" element={<About />} />
            <Route path="/mission" element={<Mission />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:productId" element={<ProductDetail />} />
            <Route path="/visual-journey" element={<VisualJourney />} />
            <Route path="/blog" element={<BlogAndFAQ />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </AnimatePresence>
    </HelmetProvider>
  );
}
