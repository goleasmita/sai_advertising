import React, { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { TbMenu } from "react-icons/tb";
import "./Navbar.css";
import logo from "../Assets/logo.png";
import { FaChevronDown, FaChevronUp } from "react-icons/fa"; // Add this to your imports
import { FaFacebook } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import { BiHomeAlt } from "react-icons/bi";
import { FaBook } from "react-icons/fa";
import { RiServiceFill } from "react-icons/ri";
import { RiTeamFill } from "react-icons/ri";
import { MdContactPage } from "react-icons/md";

const Navbar = () => {
  const [servicesOpen, setServicesOpen] = useState(false);
  const toggleServices = () => setServicesOpen(!servicesOpen);

  const location = useLocation();
  const [activeLink, setActiveLink] = useState(location.pathname);

  useEffect(() => {
    setActiveLink(location.pathname);
  }, [location.pathname]);

  const handleLinkClick = (path) => {
    setActiveLink(path);
    closeMenu();
  };

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div
        className="w-100 bg-dark text-white fixed-top py-1 small"
        style={{
          zIndex: 1051,
          height: "50px",
          padding: "0 10px",
        }}>
        <div className="d-flex justify-content-between align-items-center h-100">
          {/* Left Side: Call and Social Links */}
          <div className="d-flex align-items-center gap-3">
            <span
              style={{
                background: "rgb(168, 43, 26)",
                color: "white",
                padding: "10px",
                borderRadius: "20px",
              }}>
              Call:{" "}
              <a
                href="tel:+918433594448"
                className="text-white text-decoration-none fw-bold">
                +91 84335 94448
              </a>
            </span>

            <a
              href="https://www.facebook.com/Saiadvt591/"
              target="_blank"
              rel="noreferrer"
              className="icons">
              <FaFacebook
                style={{ color: "rgb(166, 179, 231)", fontSize: "29px" }}
              />
            </a>

            <a
              href="https://www.linkedin.com/in/sai-advertisement-2b8068223/"
              target="_blank"
              rel="noreferrer"
              className="icons">
              <FaLinkedin
                style={{ color: "rgb(166, 179, 231)", fontSize: "29px" }}
              />
            </a>

            <a
              href="https://www.instagram.com/sai_advertisement/"
              target="_blank"
              rel="noreferrer"
              className="icons">
              <FaInstagramSquare
                style={{ color: "rgb(166, 179, 231)", fontSize: "29px" }}
              />
            </a>
          </div>

          {/* Right Side: Button to open modal */}
          <button
            className="btn btn-danger btn-sm mx-3"
            data-bs-toggle="modal"
            data-bs-target="#contactModal">
            Enquiry
          </button>
        </div>
        <div
          className="modal fade"
          id="contactModal"
          tabIndex="-1"
          aria-labelledby="contactModalLabel"
          aria-hidden="true">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="contactModalLabel">
                  Contact Form
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"></button>
              </div>
              <div className="modal-body">
                <form>
                  <div className="mb-3">
                    <input
                      type="text"
                      className="form-control"
                      id="name"
                      required
                      placeholder="Name"
                    />
                  </div>
                  <div className="mb-3">
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      placeholder="Email Id"
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <textarea
                      className="form-control"
                      id="message"
                      rows="3"
                      placeholder="Write Message"
                      required></textarea>
                  </div>
                  <button type="submit" className="btn ">
                    Submit
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      <nav
        className={`navbar fixed-top d-flex justify-content-between align-items-center px-4 ${
          scrolled ? "scrolled-navbar" : "bg-transparent"
        }`}>
        <div className="navbar-brand d-flex align-items-center gap-2 pt-5">
          <Link to="/">
            <img
              src={logo}
              alt="Logo"
              width="80"
              height="80"
              className="d-inline-block align-text-top"
            />
          </Link>
          <h1 className="mb-0 text-danger">Sai Advertisement</h1>
        </div>

        <div className="d-flex align-items-center gap-4">
          <button
            onClick={toggleMenu}
            className="navbar-toggler text-dark mt-5 focus:outline-none focus:ring-0"
            style={{
              fontSize: "40px",
              border: "none",
              backgroundColor: "transparent",
            }}
            aria-label="Toggle navigation">
            <TbMenu />
          </button>
        </div>
      </nav>

      {/* Custom mobile menu */}
      {menuOpen && (
        <div className="mobile-menu">
          <div className="mobile-menu-header d-flex justify-content-between align-items-center p-3">
            <h5 className="mb-0">Menu</h5>
            <button
              onClick={closeMenu}
              className="btn-close custom-close-btn"
              aria-label="Close menu"></button>
          </div>
          <ul className="list-unstyled p-3">
            <li>
              <Link
                to="/"
                onClick={() => handleLinkClick("/")}
                className={`nav-link-custom ${
                  activeLink === "/" ? "active" : ""
                }`}
                style={{
                  color: activeLink === "/" ? "#355c9a" : "inherit",
                  fontWeight: activeLink === "/" ? "bold" : "normal",
                }}>
                <BiHomeAlt style={{ fontSize: "30px" }} /> Home
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                onClick={() => handleLinkClick("/about")}
                className={`nav-link-custom ${
                  activeLink === "/about" ? "active" : ""
                }`}
                style={{
                  color: activeLink === "/about" ? "#355c9a" : "inherit",
                  fontWeight: activeLink === "/about" ? "bold" : "normal",
                }}>
                <FaBook style={{ fontSize: "30px" }} /> About
              </Link>
            </li>
            <li className="mb-3">
              <button
                className="btn w-100 d-flex justify-content-between align-items-center p-0"
                onClick={toggleServices}
                style={{
                  background: "none",
                  border: "none",
                  color: "inherit",
                }}>
                <span
                  className="a1"
                  style={{ fontWeight: "400", color: "black" }}>
                  <Link
                    to="/service"
                    onClick={() => handleLinkClick("/service")}
                    className={`nav-link-custom ${
                      activeLink === "/service" ? "active" : ""
                    }`}
                    style={{
                      color: activeLink === "/service" ? "#355c9a" : "inherit",
                      fontWeight: activeLink === "/service" ? "bold" : "normal",
                    }}>
                    <RiServiceFill style={{ fontSize: "30px" }} />
                    Services
                  </Link>
                </span>
                {servicesOpen ? <FaChevronUp /> : <FaChevronDown />}
              </button>
              {servicesOpen && (
                <ul className="list-unstyled ps-3 mt-2">
                  <li className="mb-2">
                    <Link
                      to="/outdoor"
                      onClick={() => handleLinkClick("/outdoor")}
                      style={{
                        color:
                          activeLink === "/outdoor" ? "#355c9a" : "inherit",
                        fontWeight:
                          activeLink === "/outdoor" ? "bold" : "normal",
                      }}>
                      Outdoor
                    </Link>
                  </li>
                  <li className="mb-2">
                    <Link
                      to="/indoor"
                      onClick={() => handleLinkClick("/indoor")}
                      style={{
                        color: activeLink === "/indoor" ? "#355c9a" : "inherit",
                        fontWeight:
                          activeLink === "/indoor" ? "bold" : "normal",
                      }}>
                      Indoor
                    </Link>
                  </li>
                  <li className="mb-2">
                    <Link
                      to="/digital"
                      onClick={() => handleLinkClick("/digital")}
                      style={{
                        color:
                          activeLink === "/digital" ? "#355c9a" : "inherit",
                        fontWeight:
                          activeLink === "/digital" ? "bold" : "normal",
                      }}>
                      Digital Marketing
                    </Link>
                  </li>
                  <li className="mb-2">
                    <Link
                      to="/printing"
                      onClick={() => handleLinkClick("/printing")}
                      style={{
                        color:
                          activeLink === "/printing" ? "#355c9a" : "inherit",
                        fontWeight:
                          activeLink === "/printing" ? "bold" : "normal",
                      }}>
                      Printing Solution
                    </Link>
                  </li>
                </ul>
              )}
            </li>

            <li className="mb-3">
              <Link
                to="/client"
                onClick={() => handleLinkClick("/client")}
                style={{
                  color: activeLink === "/client" ? "#355c9a" : "inherit",
                  fontWeight: activeLink === "/client" ? "bold" : "normal",
                }}>
                <RiTeamFill style={{ fontSize: "30px" }} /> Clients
              </Link>
            </li>
            <li className="mb-3">
              <Link
                to="/contact"
                onClick={() => handleLinkClick("/contact")}
                style={{
                  color: activeLink === "/contact" ? "#355c9a" : "inherit",
                  fontWeight: activeLink === "/contact" ? "bold" : "normal",
                }}>
                <MdContactPage style={{ fontSize: "30px" }} /> Contact
              </Link>
            </li>
          </ul>
        </div>
      )}
    </>
  );
};

export default Navbar;
