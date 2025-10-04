import React from "react";
import logo from "../Assets/logo.png";
import { Link } from "react-router-dom";
import { FaFacebook } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import { MdCall } from "react-icons/md";
import { LiaWhatsapp } from "react-icons/lia";
import { BiSolidMessageRoundedDots } from "react-icons/bi";

export default function Footer() {
  return (
    <div className="footer text-center ">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 pt-5">
            <p>
              © 2025 Sai Advertisement. <br /> All rights reserved. <br />{" "}
              Privacy Policy
            </p>
          </div>

          <div className="col-lg-4">
            <img src={logo} alt="" />
          </div>

          <div className="col-lg-4 pt-3">
            <p>
              <a
                href="https://www.facebook.com/Saiadvt591/"
                target="_blank"
                rel="noreferrer">
                <FaFacebook style={{ color: "#4c67ab", fontSize: "40px" }} />
              </a>{" "}
              <a
                href="https://www.linkedin.com/in/sai-advertisement-2b8068223/"
                target="_blank"
                rel="noreferrer">
                <FaLinkedin style={{ color: "#4c67ab", fontSize: "40px" }} />
              </a>{" "}
              <a
                href="https://www.instagram.com/sai_advertisement/"
                target="_blank"
                rel="noreferrer">
                <FaInstagramSquare
                  style={{ color: "#4c67ab", fontSize: "40px" }}
                />
              </a>{" "}
            </p>
            <p>
              {" "}
              Email: saiadvt591@gmail.com <br /> Phone: +91 - 84335 94448
            </p>
          </div>
        </div>
      </div>
      <a
        href="tel:+918433594448"
        style={{
          color: "white",

          textDecoration: "none",
          borderRadius: 5,
          fontWeight: "bold",
        }}>
        <MdCall className="phone" />
      </a>
      <Link to="/contact">
        <BiSolidMessageRoundedDots className="msg" />
      </Link>
      <a
        href="https://wa.me/8433594448?text=Hi, I'm interested in your advertising services. Can you tell me more about your packages and pricing?"
        target="_blank"
        rel="noreferrer">
        <LiaWhatsapp className="whatsapp" />
      </a>
    </div>
  );
}
