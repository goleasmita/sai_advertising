import React from "react";
import logo from "../Assets/up-arrow.png";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css"; // important! to import Splide default CSS
import { AutoScroll } from "@splidejs/splide-extension-auto-scroll";
import { Link } from "react-router-dom";
// import { Direction } from "./../../node_modules/@splidejs/splide/src/js/components/Direction/Direction";

export default function Client() {
  const imageStyle = {
    // width: "200px",
    // height: "200px",
    borderRadius: "50%",
    border: "1px solid #FFFFFF33",
    objectFit: "cover",
  };

  const products = [
    {
      image:
        "https://static.wixstatic.com/media/f1f95a_e53b88513c004e84819204908ad64723~mv2.jpg/v1/fill/w_650,h_653,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/f1f95a_e53b88513c004e84819204908ad64723~mv2.jpg",
      title: "Kala Beauty",
      oldPrice: "£500.00",
      newPrice: "£390.00",
    },
    {
      image:
        "https://static.wixstatic.com/media/f1f95a_f9bf6354619a4cb2af1c547313a1ece2~mv2.jpg/v1/fill/w_650,h_653,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/f1f95a_f9bf6354619a4cb2af1c547313a1ece2~mv2.jpg",
      title: "MedPlus Medical",
      oldPrice: "£750.00",
      newPrice: "£500.00",
    },
    {
      image:
        "https://static.wixstatic.com/media/f1f95a_9fdaad4a1b02400eb87f16587f65f012~mv2.jpg/v1/fill/w_650,h_653,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/f1f95a_9fdaad4a1b02400eb87f16587f65f012~mv2.jpg",
      title: "Monto Carlo",
      oldPrice: "£400.00",
      newPrice: "£350.00",
    },
    {
      image:
        "https://static.wixstatic.com/media/f1f95a_09caca24bb5b4055974e60fb0e248526~mv2.jpg/v1/fill/w_651,h_653,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/f1f95a_09caca24bb5b4055974e60fb0e248526~mv2.jpg",
      title: "Abhyudaya Logo",
      oldPrice: "£400.00",
      newPrice: "£350.00",
    },
    {
      image:
        "https://static.wixstatic.com/media/f1f95a_a3b2c663e38347adba523b8c2013269b~mv2.jpg/v1/fill/w_650,h_653,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/f1f95a_a3b2c663e38347adba523b8c2013269b~mv2.jpg",
      title: "Brand Factory",
      oldPrice: "£700.00",
      newPrice: "£550.00",
    },
    {
      image:
        "https://static.wixstatic.com/media/f1f95a_88ad712713fb47f3a8aec2bfe821cfc4~mv2.png/v1/fill/w_690,h_646,al_c,q_90,enc_auto/f1f95a_88ad712713fb47f3a8aec2bfe821cfc4~mv2.png",
      title: "YashwantRao School Logo",
      oldPrice: "£700.00",
      newPrice: "£550.00",
    },
    {
      image:
        "https://static.wixstatic.com/media/f1f95a_d5d74950fd7141fe8f9522754dd9d398~mv2.jpg/v1/fill/w_650,h_653,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/f1f95a_d5d74950fd7141fe8f9522754dd9d398~mv2.jpg",
      title: "Terna Hospital",
      oldPrice: "£700.00",
      newPrice: "£550.00",
    },
    {
      image:
        "https://static.wixstatic.com/media/f1f95a_caa7ab8b41e44739bb76f4a985fc0192~mv2.jpg/v1/fill/w_650,h_653,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/f1f95a_caa7ab8b41e44739bb76f4a985fc0192~mv2.jpg",
      title: "U Clean",
      oldPrice: "£700.00",
      newPrice: "£550.00",
    },
  ];

  const card = [
    {
      image:
        "https://static.wixstatic.com/media/f1f95a_4ae95c69099e406f8d976f04648f6d59~mv2.jpg/v1/fill/w_641,h_644,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/f1f95a_4ae95c69099e406f8d976f04648f6d59~mv2.jpg",
      title: "Chaha House",
    },
    {
      image:
        "https://static.wixstatic.com/media/f1f95a_bc6ff387bb0248c2bc1f5e75c31ef8ba~mv2.jpg/v1/fill/w_641,h_644,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/f1f95a_bc6ff387bb0248c2bc1f5e75c31ef8ba~mv2.jpg",
      title: "Smokin Joes",
    },
    {
      image:
        "https://static.wixstatic.com/media/f1f95a_519977fca64041cf8be0a42ab5db0011~mv2.jpg/v1/fill/w_641,h_644,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/f1f95a_519977fca64041cf8be0a42ab5db0011~mv2.jpg",
      title: "SRL Diagnostics",
    },
    {
      image:
        "https://static.wixstatic.com/media/f1f95a_62c56e86040943a58adb1712d9f6905d~mv2.jpg/v1/fill/w_641,h_644,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/f1f95a_62c56e86040943a58adb1712d9f6905d~mv2.jpg",
      title: "Wellness ",
    },
    {
      image:
        "https://static.wixstatic.com/media/f1f95a_c183e552e76b43dea798eb4e1fd2f970~mv2.jpg/v1/fill/w_641,h_644,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/f1f95a_c183e552e76b43dea798eb4e1fd2f970~mv2.jpg",
      title: "FX Auto ",
    },
    {
      image:
        "https://static.wixstatic.com/media/f1f95a_e7bb5f91209a499db166c527e65f003f~mv2.jpg/v1/fill/w_641,h_644,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/f1f95a_e7bb5f91209a499db166c527e65f003f~mv2.jpg",
      title: "GET",
    },
    {
      image:
        "https://static.wixstatic.com/media/f1f95a_496fbab0482343cea8cbc3bf64a241ff~mv2.jpg/v1/fill/w_641,h_644,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/f1f95a_496fbab0482343cea8cbc3bf64a241ff~mv2.jpg",
      title: "Edu First",
    },
    {
      image:
        "https://static.wixstatic.com/media/f1f95a_7d7c2c9b400b4f1aa681ffc22a97e1f7~mv2.jpg/v1/fill/w_641,h_644,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/f1f95a_7d7c2c9b400b4f1aa681ffc22a97e1f7~mv2.jpg",
      title: "Eledge",
    },
  ];

  return (
    <div>
      <div
        className="container-fluid client text-center"
        style={{ width: "85%", marginTop: "200px", position: "relative" }}>
        <div className="row">
          {/* Text Section */}
          <div
            className="col-xl-10 col-lg-12 col-md-12 mb-5"
            data-aos="fade-up"
            data-aos-delay="100">
            <h4>Clientele</h4>
            <h1>Our Creative Collaborations</h1>
            <p>
              We’re not a run-of-the-mill Advertising & Marketing Firm and
              neither are our clients. Our unique and creative approach is why
              we’ve been in such high demand since we opened our doors in 2013.
              Check out some of our most recent clients below.
            </p>
            <Link to="/service">
              <button className="btn1">Services</button>
            </Link>

            <Link to="/contact">
              <button className="btn2">Contact</button>
            </Link>
          </div>

          {/* Image Decorations */}
          <div
            className="col-xl-1 col-lg-12 col-md-12 d-none d-lg-none d-xl-block "
            data-aos="fade-up"
            data-aos-delay="200">
            <img
              src={logo}
              style={{
                position: "absolute",
                height: "100px",
                width: "100px",
                right: "10px",
                top: "80px",
              }}
              alt=""
            />
            <img
              src="https://askproject.net/brance/wp-content/uploads/sites/134/2023/03/Asset-5.png"
              style={{
                position: "absolute",
                height: "200px",
                width: "120px",
                right: "-120px",
                zIndex: "10",
              }}
              alt=""
            />
            <img
              src="https://askproject.net/brance/wp-content/uploads/sites/134/2023/03/Asset-9.png"
              style={{
                position: "absolute",
                height: "150px",
                width: "110px",
                right: "-110px",
                top: "150px",
              }}
              alt=""
            />
            <img
              src="https://askproject.net/brance/wp-content/uploads/sites/134/2023/03/quote_Asset-10.png"
              style={{
                position: "absolute",
                height: "50px",
                width: "70px",
                right: "20px",
                top: "260px",
              }}
              alt=""
            />
          </div>

          {/* Client Carousel */}
        </div>
      </div>
      <div
        className="container-fluid"
        style={{ width: "86%", marginBottom: "100px" }}>
        <div
          className="col-xl-12 col-lg-12 col-md-12 mt-5 client2"
          data-aos="fade-up"
          data-aos-delay="100">
          <div className="relative flex h-full">
            <div
              className="container-fluid max-w-screen-xl mx-auto relative z-20 overflow-x-hidden"
              style={{ width: "100%", marginTop: "50px" }}>
              <Splide
                options={{
                  type: "loop",
                  autoScroll: {
                    pauseOnHover: true,
                    pauseOnFocus: false,
                    rewind: true,
                    speed: 2,
                  },
                  arrows: false,
                  pagination: false,
                  fixedWidth: "340px",
                  gap: "10px",
                }}
                extensions={{ AutoScroll }}>
                {products.map((product, index) => (
                  <SplideSlide key={index}>
                    <div
                      className="card mb-3"
                      style={{
                        border: "none",
                        background: "rgb(195, 220, 244) ",
                      }}>
                      <div className="row g-0 text-center mx-auto">
                        <div className="col-md-12 col-sm-12 ">
                          <img
                            className="card-img-top smallimg"
                            src={product.image}
                            alt={product.title}
                            style={imageStyle}
                          />
                        </div>
                        <div className="col-sm-12 ">
                          <div className="card-body">
                            <h5 className="card-title">{product.title}</h5>
                          </div>
                        </div>
                      </div>
                    </div>
                  </SplideSlide>
                ))}
              </Splide>
            </div>
          </div>

          <div className="relative flex h-full">
            <div
              className="container-fluid max-w-screen-xl mx-auto relative z-20 overflow-x-hidden"
              style={{ width: "100%" }}>
              <Splide
                options={{
                  type: "loop",
                  autoScroll: {
                    pauseOnHover: true,
                    pauseOnFocus: false,
                    rewind: true,
                    speed: 1,
                    direction: "rtl",
                  },
                  arrows: false,
                  pagination: false,
                  fixedWidth: "340px",
                  gap: "12px",
                }}
                extensions={{ AutoScroll }}>
                {card.map((product, index) => (
                  <SplideSlide key={index}>
                    <div
                      className="card mb-3"
                      style={{
                        border: "none",
                        background: "rgb(209, 209, 248) ",
                      }}>
                      <div className="row g-0 text-center mx-auto">
                        <div className="col-md-12 col-sm-12 ">
                          <img
                            className="card-img-top smallimg"
                            src={product.image}
                            alt={product.title}
                            style={imageStyle}
                          />
                        </div>
                        <div className="col-sm-12 ">
                          <div className="card-body">
                            <h5 className="card-title">{product.title}</h5>
                          </div>
                        </div>
                      </div>
                    </div>
                  </SplideSlide>
                ))}
              </Splide>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
