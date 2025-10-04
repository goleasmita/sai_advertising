import React from "react";
import "../pages/Home";
import { Link } from "react-router-dom";
import sai from "../Assets/sai.png";
import sai2 from "../Assets/sai2.png";
import sai3 from "../Assets/sai3.png";
import { FaArrowRight } from "react-icons/fa";
import { IoChatbox } from "react-icons/io5";
import { IoDesktop } from "react-icons/io5";
import { RiAdvertisementFill } from "react-icons/ri";
import { IoPhonePortrait } from "react-icons/io5";
import { IoArchive } from "react-icons/io5";
import { IoIosPrint } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";

export default function Home() {
  return (
    <div style={{ marginBottom: "50px" }}>
      <div className="home">
        <div className="container-fluid text-center ">
          <h1 className=" " data-aos="fade-up" data-aos-delay="100">
            Brand is <br />{" "}
            <span
              style={{
                color: "black",
              }}>
              Our
            </span>{" "}
            <br /> Speciality
          </h1>
          <p data-aos="fade-up" data-aos-delay="200">
            We believe everything is connected, that means a media agency <br />{" "}
            has to think and operate in an entirely new way.
          </p>
          <Link to="/service">
            <button className="btn1" data-aos="fade-up" data-aos-delay="200">
              Explore All Work
            </button>
          </Link>
          <Link to="/about">
            <button className="btn2 " data-aos="fade-up" data-aos-delay="200">
              About Us
            </button>
          </Link>
          <div className="cart-wrap cart01 ">
            <div
              className="cart  cart-big cart-asus"
              data-link="./cases/asus-game/"></div>
          </div>
          <div className="cart-wrap cart02">
            <div
              className="cart  cart-big cart-north"
              data-link="./cases/north-game/"></div>
          </div>
          <div className="cart-wrap cart03">
            <div
              className="cart  cart-big cart-vodafone"
              data-link="./cases/vodafone-game/"></div>
          </div>
          <div className="cart-wrap  cart04">
            <div
              className="cart  cart-big cart-garnier"
              data-link="./cases/garnier-game/"></div>
          </div>
          <div className="cart-wrap cart05">
            <div
              className="cart  cart-big cart-samsung"
              data-link="./cases/samsung/"></div>
          </div>
          <div className="cart-wrap cart06">
            <div
              className="cart cart-big cart-dartmouth"
              data-link="./cases/dartmouth-ar/"></div>
          </div>
        </div>
      </div>

      <section className="section iservice">
        <div className="container-fluid" style={{ width: "75%" }}>
          <h2
            data-aos="fade-up"
            data-aos-delay="100"
            className="h2 section-title">
            Services We Provided
          </h2>
          <hr
            data-aos="fade-up"
            data-aos-delay="100"
            style={{
              width: "200px",
              border: "1px solid #4c67ab",
              margin: "auto",
            }}
          />
          <p
            className="section-text pt-5"
            data-aos="fade-up"
            data-aos-delay="200">
            We offer a wide range of advertising products (ranging from Banners,
            Vinyls, Visiting Cards to Signages and Hoardings) and services
            (Consultation to Website building to Digital marketing to the
            installation of products).
          </p>
          <div className="row grid-list">
            <div
              className="col-xxl-4 col-xl-6 col-lg-6 col-md-12 mt-4"
              data-aos="fade-up"
              data-aos-delay="100">
              <div className="iservice-card">
                <div
                  className="card-icon"
                  style={{ backgroundColor: "#13c4a1" }}>
                  <IoChatbox />
                </div>
                <h3 className="h3 pt-3">
                  <Link to="/service" className="card-title">
                    SEO Optimization
                  </Link>
                </h3>
                <p className="card-text pt-3">
                  With billions of searches per day on Google, you can use
                  Search ads to make sure potential customers notice your brand,
                  consider your offerings and take action.
                </p>
              </div>
            </div>
            <div
              className="col-xxl-4 col-xl-6 col-lg-6 col-md-12 mt-4"
              data-aos="fade-up"
              data-aos-delay="100">
              <div className="iservice-card">
                <div
                  className="card-icon"
                  style={{ backgroundColor: "#6610f2" }}>
                  <IoDesktop name="desktop" />
                </div>
                <h3 className="h3 pt-3">
                  <Link to="/service" className="card-title">
                    Digital Marketing
                  </Link>
                </h3>
                <p className="card-text pt-3">
                  Find the right keywords to target your audience on Display,
                  Search, Video &amp; App ads. Show ads to more customers on
                  Google when they search for your products or services.
                </p>
              </div>
            </div>
            <div
              className="col-xxl-4 col-xl-6 col-lg-6 col-md-12 mt-4"
              data-aos="fade-up"
              data-aos-delay="100">
              <div className="iservice-card">
                <div
                  className="card-icon"
                  style={{ backgroundColor: "#ffb700" }}>
                  <RiAdvertisementFill name="bulb" />
                </div>
                <h3 className="h3 pt-3">
                  <Link to="/service" className="card-title">
                    Outdoor Advertising
                  </Link>
                </h3>
                <p className="card-text pt-3">
                  In the last couple of decades, outdoor advertising has become
                  prominent. It is a great platform for creating brand
                  awareness, building brand visibility and it's popularity.
                </p>
              </div>
            </div>
            <div
              className="col-xxl-4 col-xl-6 col-lg-6 col-md-12 mt-4"
              data-aos="fade-up"
              data-aos-delay="100">
              <div className="iservice-card">
                <div
                  className="card-icon"
                  style={{ backgroundColor: "#fc3549" }}>
                  <IoPhonePortrait name="phone-portrait" />
                </div>
                <h3 className="h3 pt-3">
                  <Link to="/service" className="card-title">
                    Indoor Advertising
                  </Link>
                </h3>
                <p className="card-text pt-3">
                  It offers strong retention of potential clients. By choosing
                  the correct location to display your advertisements you’ll be
                  able to bring your indoor campaigns close to those who really
                  matter.
                </p>
              </div>
            </div>
            <div
              className="col-xxl-4 col-xl-6 col-lg-6 col-md-12 mt-4"
              data-aos="fade-up"
              data-aos-delay="100">
              <div className="iservice-card">
                <div
                  className="card-icon"
                  style={{ backgroundColor: "#00d280" }}>
                  <IoArchive name="archive" />
                </div>
                <h3 className="h3 pt-3">
                  <Link to="/service" className="card-title">
                    Email Marketing
                  </Link>
                </h3>
                <p className="card-text pt-3">
                  Establish Your Professional Online Presence with a Custom
                  Business Website. Grow Your Business with a Powerful,
                  Comprehensive Website Tailored to Your Brand.
                </p>
              </div>
            </div>
            <div
              className="col-xxl-4 col-xl-6 col-lg-6 col-md-12 mt-4"
              data-aos="fade-up"
              data-aos-delay="100">
              <div className="iservice-card">
                <div
                  className="card-icon"
                  style={{ backgroundColor: "#ff612f" }}>
                  <IoIosPrint name="build" />
                </div>
                <h3 className="h3 pt-3">
                  <Link tp="/service" className="card-title">
                    Printing Solutions
                  </Link>
                </h3>
                <p className="card-text pt-3">
                  In the last couple of decades, outdoor advertising has become
                  prominent. It is a great platform for creating brand
                  awareness, building brand visibility and it's popularity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="home2 overflow-hidden ">
        <div className="container-fluid" style={{ width: "88%" }}>
          <div className="row">
            <div
              className="col-12 col-sm-12  col-lg-12 col-md-12 col-xl-6 pt-5 mt-5 mx-auto"
              data-aos="fade-up"
              data-aos-delay="300">
              <img
                className="img-top"
                src="https://cdn.pixabay.com/photo/2023/10/10/05/52/website-8305450_1280.jpg"
                alt=""
                style={{ width: "100%", position: "relative", height: "100%" }}
              />
              <img
                src="https://askproject.net/brance/wp-content/uploads/sites/134/2023/03/Asset-5.png"
                alt=""
                className="cartoon"
                style={{
                  position: "absolute",
                  left: "0px",
                  top: "20px",
                }}
              />
            </div>

            <div
              className="col-12 col-sm-12  col-lg-12 col-md-12 col-xl-5 about2"
              data-aos="fade-up"
              data-aos-delay="100">
              <h1 className="pb-4">About Us</h1>
              <h2>
                Letting You Have The <br /> Best Brands
              </h2>
              <p>
                Established in the year 2013 by a young entrepreneur, we aim to
                provide quality services and products to increase brand
                awareness, sales and trustworthy customers of our clients. We
                strive to improve our skills and help our clients to make the
                best use of advertising tools to achieve their target.
              </p>

              <Link to="/about">
                {" "}
                <button className="home2-btn">
                  About Us
                  <FaArrowRight style={{ marginLeft: "10px" }} />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="best-brand mx-auto ">
        <div
          className="best-brand-content text-center"
          data-aos="fade-up"
          data-aos-delay="100">
          <h4>Brand Solutions</h4>
          <h2>Making Every Brand Popular</h2>
          <p>
            We believe everything is connected, that means a media agency has to
            think and operate in an entirely new way.
          </p>
          <Link to="/service">
            {" "}
            <button className="mx-auto text-center">View More</button>
          </Link>
        </div>{" "}
        <br /> <br />
        <div className="container-fluid " style={{ width: "89%" }}>
          <div className="row ">
            <div
              className="col-lg-4 col-md-6 mt-5 mx-auto"
              data-aos="fade-up"
              data-aos-delay="100">
              <img src={sai} alt="" className=" w-100" />
              <div className="row g-5">
                <div className="col-lg-9 col-sm-9">
                  <h3>Street Ads</h3>
                  <Link to="/service">
                    <h5>
                      About Services
                      <IoIosArrowForward />{" "}
                    </h5>
                  </Link>
                  <Link to="/service">
                    <button className="mt-2" style={{ width: "120px" }}>
                      View
                    </button>
                  </Link>
                </div>
              </div>
            </div>

            <div
              className="col-lg-4 col-md-6 mt-5 mx-auto"
              data-aos="fade-up"
              data-aos-delay="200">
              <img src={sai2} alt="" className=" w-100" />
              <div className="row g-5">
                <div className="col-lg-9 col-sm-9">
                  <h3>Hoarding Board</h3>
                  <Link to="/service">
                    <h5>
                      About Services <IoIosArrowForward />{" "}
                    </h5>
                  </Link>

                  <Link to="/service">
                    <button className="mt-2" style={{ width: "120px" }}>
                      View
                    </button>
                  </Link>
                </div>
              </div>
            </div>

            <div
              className="col-lg-4 col-md-6 mt-5 mx-auto"
              data-aos="fade-up"
              data-aos-delay="100">
              <img src={sai3} alt="" className=" w-100" />
              <div className="row g-5">
                <div className="col-lg-9 col-sm-9">
                  <h3>Door Ads</h3>
                  <Link to="/service">
                    <h5>
                      About Services <IoIosArrowForward />{" "}
                    </h5>
                  </Link>

                  <Link to="/service">
                    <button className="mt-2" style={{ width: "120px" }}>
                      View
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="advertising mt-4 overflow-hidden"
        data-aos="fade-up"
        data-aos-delay="100">
        <div className="container-fluid " style={{ width: "88%" }}>
          <div className="row ad">
            <div className="col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-6 p-4">
              <h1 className="mt-3">
                Advertising <br /> & Branding
              </h1>
              <p>
                We believe everything is connected, that means a media agency
                has to think and operate in an entirely new way.
              </p>
              <br />
              <p>
                With over three decades of experience, enable the complex &
                pluralistic society to reach decisions effectively, thereby
                facilitating mutual understanding among groups and institutions.
                We understand the attitudes and values in achieving goals, and
                therefore serve to bring private and public policies into
                harmony, by employing professional communications skills
                proficiently.
              </p>
            </div>
            <div
              className=" col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-6 p-2"
              data-aos="fade-up"
              data-aos-delay="200">
              <div className="row ">
                <div className="col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-6">
                  <div className="card  mb-3" style={{ width: "100%" }}>
                    <div className="card-body ">
                      <h4 className="card-title">Creative Services</h4>
                      <p className="card-text">
                        Our services include Advertising and Branding through
                        conventional channels like Print...
                        <br /> <br />
                        <br />
                        <Link to="/read">Read More...</Link>
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className=" col-sm-12 col-lg-6 col-sm-6 col-md-6"
                  data-aos="fade-up"
                  data-aos-delay="200">
                  <div className="card  mb-3" style={{ width: "100%" }}>
                    <div className="card-body ">
                      <h4 className="card-title">
                        Rubber Band is the New 3600
                      </h4>
                      <p className="card-text">
                        Advertising has moved on from communications integration
                        to channel neutrality. It was the
                        <br /> <br />
                        <Link to="/read">Read More...</Link>
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className="col-sm-12 col-lg-6 col-sm-6 col-md-6"
                  data-aos="fade-up"
                  data-aos-delay="200">
                  <div className="card  mb-3" style={{ width: "100%" }}>
                    <div className="card-body ">
                      <h4 className="card-title">Over a Chilled ‘Bear’</h4>
                      <p className="card-text">
                        How many people pronounce ‘Bear’ as ‘Beer’? Well, take a
                        poll in India and the Beer-Bear-pronouncers will win by
                        <br /> <br />
                        <Link to="/read">Read More...</Link>
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className="col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-6"
                  data-aos="fade-up"
                  data-aos-delay="200">
                  <div className="card  mb-3" style={{ width: "100%" }}>
                    <div className="card-body ">
                      <h4 className="card-title">The Fear of Good!</h4>
                      <p className="card-text">
                        Big Bears is all about brilliant ideas that work! We
                        believe in: “Good is the enemy of the great.” Be it
                        <br /> <br />
                        <Link to="/read">Read More...</Link>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="advertising2 mt-4 overflow-hidden"
        data-aos="fade-up"
        data-aos-delay="100"
        style={{ position: "relative" }}>
        <div className="container-fluid " style={{ width: "88%" }}>
          <div className="row ad">
            <div className="col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-6 p-4">
              <h1 className="mt-3">
                Digital <br /> Branding
              </h1>
              <p className="main">
                Sai Advertisers has a vast pool of talent, which draws
                inspiration from the varied experience and expertise to deliver
                creativity that not only truly stands out, but importantly
                delivering on-time is one of the primary focus of the agency.
              </p>
            </div>
            <div
              className=" col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-6 p-2"
              data-aos="fade-up"
              data-aos-delay="200">
              <div className="row ">
                <div className="col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-6">
                  <div className="card  mb-3" style={{ width: "100%" }}>
                    <div className="card-body ">
                      <h4 className="card-title">Digital Services</h4>
                      <p className="card-text">
                        Our Digital Services include online promotions and
                        contests, Social Media Marketing (on FB, LinkedIn, and
                        Twitter),
                        <br /> <br />
                        <br />
                      </p>
                      <Link to="/read-more">Read More...</Link>
                    </div>
                  </div>
                </div>
                <div
                  className=" col-sm-12 col-lg-6 col-sm-6 col-md-6"
                  data-aos="fade-up"
                  data-aos-delay="200">
                  <div className="card  mb-3" style={{ width: "100%" }}>
                    <div className="card-body ">
                      <h4 className="card-title">Analytics that Rock!</h4>
                      <p className="card-text">
                        Our Competitor Analysis is thorough, revealing how
                        competitors are performing, where do they rank ...
                        <br /> <br />
                      </p>
                      <Link to="/read-more">Read More...</Link>
                    </div>
                  </div>
                </div>
                <div
                  className="col-sm-12 col-lg-6 col-sm-6 col-md-6"
                  data-aos="fade-up"
                  data-aos-delay="200">
                  <div className="card  mb-3" style={{ width: "100%" }}>
                    <div className="card-body ">
                      <h4 className="card-title">Keywords that Work!</h4>
                      <p className="card-text">
                        Sai Advertisement Keywords Analysis team includes
                        Digital Marketing experts, award-winning writers, and...
                        <br /> <br />
                      </p>
                      <Link to="/read-more">Read More...</Link>
                    </div>
                  </div>
                </div>
                <div
                  className="col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-6"
                  data-aos="fade-up"
                  data-aos-delay="200">
                  <div className="card  mb-3" style={{ width: "100%" }}>
                    <div className="card-body ">
                      <h4 className="card-title">The Goldilocks Zone</h4>
                      <p className="card-text">
                        We can come up with the best Digital Plans for our
                        clients because we do our homework. Every brand, every
                        client ...
                        <br /> <br />
                      </p>
                      <Link to="/read-more">Read More...</Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div>
          <img
            src="https://askproject.net/brance/wp-content/uploads/sites/134/2023/03/icon_5.png"
            alt=""
            className="d-none d-lg-block d-md-block "
            style={{
              position: "absolute",
              width: "200px",
              height: "200px",
              top: "0px",
              left: "-35px",
            }}
          />
          <img
            src="https://askproject.net/brance/wp-content/uploads/sites/134/2023/03/Asset-6-712x1536.png"
            alt=""
            className="d-none d-lg-block d-md-none "
            style={{
              position: "absolute",
              width: "150px",
              height: "300px",
              top: "0px",
              right: "-20px",
            }}
          />
        </div>
      </section>

      <section className="home3 text-center">
        <h1
          className="text-center pt-5"
          data-aos="fade-up"
          data-aos-delay="100">
          Current Campaigns
        </h1>
        <hr
          data-aos="fade-up"
          data-aos-delay="100"
          className="mt-3"
          style={{
            border: "1px solid #4c67ab",
            width: "150px",
            margin: "auto",
            borderRadius: "100px",
          }}
        />
        <div
          className="container-fluid wrapper  g-0"
          data-aos="fade-up"
          data-aos-delay="100">
          <div className="row mx-auto text-center">
            <div className="col-lg-6 col-xl-4 col-md-6 col-sm-12 pt-5   g-0">
              <div className="card " style={{ height: "500px" }}>
                <div className="image">
                  <img
                    src="https://www.mindframeindia.com/wp-content/uploads/2024/04/Gudi-Padwa.jpg"
                    alt=""
                  />
                </div>
                <div className="info">
                  <p className="qodef-pli-excerpt">
                    Bringing Metro Grande’s Vision to Life Through Blockbuster
                    Outdoor Campaign...
                  </p>
                  <Link to="/service" style={{ textDecoration: "none" }}>
                    <h3 className="qodef-pli-title entry-title">
                      Metro Grande Blockbuster Outdoor Campaign{" "}
                    </h3>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-xl-4 col-md-6 col-sm-12 pt-5   g-0">
              <div className="card  mx-auto" style={{ height: "500px" }}>
                <div className="image">
                  <img
                    src="https://www.mindframeindia.com/wp-content/uploads/2024/05/totscamp.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="info">
                  <p class="qodef-pli-excerpt">
                    Enhancing Tots Couture Week’s Appeal with Thoughtful
                    Hoarding Design...
                  </p>
                  <Link to="/service" style={{ textDecoration: "none" }}>
                    <h3 class="qodef-pli-title entry-title">
                      Tots Couture Week (Registration Campaign){" "}
                    </h3>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-xl-4 col-sm-12 pt-5   g-0">
              <div className="card  mx-auto" style={{ height: "500px" }}>
                <div className="image">
                  <img
                    src="https://www.mindframeindia.com/wp-content/uploads/2023/12/block-2-1024x713.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="info">
                  <p class="qodef-pli-excerpt">
                    Metro Grande’s Gudi Padwa Campaign: Tradition Meets Bold
                    Outdoor Advertising...
                  </p>
                  <Link to="/service" style={{ textDecoration: "none" }}>
                    <h3 class="qodef-pli-title entry-title">
                      Metro Grande :- Gudi Padwa (Outdoor Campaign){" "}
                    </h3>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
