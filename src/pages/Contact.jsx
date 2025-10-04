import React from "react";
import { IoCall } from "react-icons/io5";
import { MdOutlineMail } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";

export default function Contact() {
  return (
    <div>
      <div
        className="container-fluid mx-auto"
        style={{ width: "85%", paddingTop: "200px", marginBottom: "140px" }}
        data-aos="fade-up"
        data-aos-delay="100">
        <div className="row g-0">
          <div className="col-lg-6">
            <div className="contact">
              <h2>Contact Us </h2>
              <div className="contact-content">
                <p>
                  {" "}
                  <a
                    style={{ textDecoration: "none", color: "black" }}
                    href="tel:+918433594448">
                    <span>
                      <IoCall />
                    </span>
                    84335 94448
                  </a>
                </p>
                <p>
                  {" "}
                  <a
                    style={{ textDecoration: "none", color: "black" }}
                    href="saiadvt591@gmail.com">
                    <span>
                      <MdOutlineMail />
                    </span>
                    saiadvt591@gmail.com
                  </a>
                </p>
                <p>
                  {" "}
                  <a
                    style={{ textDecoration: "none", color: "black" }}
                    href="https://maps.app.goo.gl/XbYMWCTbrAtpYunT7"
                    target="_blank"
                    rel="noreferrer">
                    <span>
                      <IoLocationOutline />
                    </span>
                    Sai Advertisement, Shop no. 01, Plot no. 34, near DTDC
                    courier Shiravane, industrial, sector 1, Nerul East, Nerul
                    (E, Navi Mumbai, Maharashtra 400706)
                  </a>
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-6 contact-form">
            <form>
              <h1>Send Us A Message</h1>
              <table style={{ width: "100%" }}>
                <tr>
                  <td>
                    <input
                      className="  shadow-sm   border  "
                      type="text"
                      required
                      placeholder="Name"
                    />
                  </td>
                </tr>
                <tr>
                  <td>
                    <input
                      className="shadow-sm "
                      type="email"
                      required
                      placeholder="Email"
                    />
                  </td>
                </tr>

                <tr>
                  <td>
                    {" "}
                    <input
                      className="shadow-sm "
                      type="text"
                      placeholder="Subject"
                    />
                  </td>
                </tr>
                <tr>
                  <td>
                    <input
                      className="shadow-sm "
                      type="textarea"
                      required
                      placeholder="Message"
                    />
                  </td>
                </tr>
                <tr>
                  <td>
                    <input type="submit" className="submit" />
                  </td>
                </tr>
              </table>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
