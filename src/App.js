import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "../node_modules/bootstrap/dist/js/bootstrap.min.js";
import Footer from "./components/Footer.jsx";
import AOS from "aos";
import "aos/dist/aos.css";
import Outdoor from "./pages/Outdoor.jsx";
import Indoor from "./pages/Indoor.jsx";
import Printing from "./pages/Printing.jsx";
import Digital from "./pages/Digital.jsx";
import ReadMore from "./pages/ReadMore.jsx";
import Services from "./pages/Services.jsx";
import Contact from "./pages/Contact.jsx";
import About from "./pages/About.jsx";
import Client from "./pages/Client.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import ReadMoreDigital from "./pages/ReadMoreDigital.jsx";

export default function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true, // only animate once
    });
  }, []);
  return (
    <div>
      <BrowserRouter>
        <ScrollToTop />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/outdoor" element={<Outdoor />} />
          <Route path="/indoor" element={<Indoor />} />
          <Route path="/printing" element={<Printing />} />
          <Route path="/digital" element={<Digital />} />
          <Route path="/read" element={<ReadMore />} />
          <Route path="/read-more" element={<ReadMoreDigital />} />
          <Route path="/service" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/client" element={<Client />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}
