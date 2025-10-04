import React from "react";
import { Link } from "react-router-dom";

export default function Services() {
  return (
    <div style={{ marginBottom: "250px" }}>
      <section className="services">
        <div
          className="brand-identity container-fluid"
          style={{ marginTop: "180px" }}>
          <div className="brand2"></div>
        </div>
        <h1
          style={{ paddingTop: "90px" }}
          data-aos="fade-up"
          data-aos-delay="100">
          Creative Branding Agency in Mumbai
        </h1>
        <hr
          data-aos="fade-up"
          data-aos-delay="100"
          className="mt-4"
          style={{
            border: "1px solid #4c67ab",
            width: "150px",
            margin: "auto",
            borderRadius: "100px",
          }}
        />
        <div className="container pt-5">
          <div className="row">
            <p data-aos="fade-up" data-aos-delay="200">
              We at Mind Frame India specialize in creating impactful brand
              identities and strategies to help businesses succeed in their
              respective markets. Our goal is to create a brand that will be
              remembered. Our philosophy is that a strong brand identity is the
              key to success in today’s competitive market. With our team of
              experienced branding experts, we work closely with clients to
              understand their unique business goals and target audience. We
              work closely with you to build a unique and instantly recognizable
              public image that will engage, delight and also interact with your
              target audience.
            </p>
          </div>
        </div>

        <h2 className="text-dark pt-5 " data-aos="fade-up" data-aos-delay="100">
          Taking brands from ideas to industry leaders
        </h2>
        <hr
          data-aos="fade-up"
          data-aos-delay="100"
          className="mt-4"
          style={{
            border: "1px solid #4c67ab",
            width: "150px",
            margin: "auto",
            borderRadius: "100px",
          }}
        />
        <div className="container pt-5">
          <div className="row">
            <p data-aos="fade-up" data-aos-delay="200">
              Mind Frame India offers comprehensive branding services that
              include everything from brand strategy to brand identity. As a
              branding agency, we craft brand narratives, design captivating
              visual assets, and develop integrated marketing campaigns that
              build lasting brands.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div
          className="container-fluid services2"
          data-aos="fade-up"
          data-aos-delay="100"
          style={{ width: "99%" }}>
          <div className="row ">
            <div className="col-xl-4 " data-aos="fade-up" data-aos-delay="100">
              <div className="cards mx-auto">
                <img
                  src="https://www.mindframeindia.com/wp-content/uploads/2019/07/brand-positioning-e1563777141957.png"
                  alt=""
                  className="mx-auto d-block  pt-4"
                />
                <h3>Brand Architecture</h3>
                <p>
                  There could be a brand or many sub-brands under one brand.
                  Brand Architecture is a term used for a service that helps you
                  to strengthen your brand image by letting your consumers
                  perceive your brand positively. It is a roadmap for Brand
                  Identity, Design, and Development of a new product in the
                  market.
                </p>
              </div>
            </div>

            <div className="col-xl-4 " data-aos="fade-up" data-aos-delay="200">
              <div className="cards  mx-auto">
                <img
                  src="https://www.mindframeindia.com/wp-content/uploads/2019/07/brand-name-coin-e1563777174409.png"
                  alt=""
                  className="mx-auto d-block pt-4"
                />
                <h3>Brand Identity</h3>
                <p>
                  We coin a brand name what wows you, your audiences and your
                  competitors around the globe. We coin a brand name that
                  creates excitement among your audiences to learn more about
                  your brand. We coin a brand name that distinguishes you from
                  your competitors and promotes the right image of your brand in
                  the minds of your target audiences.
                </p>
              </div>
            </div>

            <div className="col-xl-4 " data-aos="fade-up" data-aos-delay="100">
              <div className="cards mx-auto">
                <img
                  src="https://www.mindframeindia.com/wp-content/uploads/2019/07/research-brand-reasearch-e1563776970617.png"
                  alt=""
                  className="mx-auto d-block  pt-4"
                />
                <h3>Brand Research & Strategy</h3>
                <p>
                  We start off by listening to you carefully and end nowhere
                  when it comes to brand research. We pull together all the
                  existing resources of information that provides us an
                  effective 360° view of your brand. We utilize every ounce of
                  our research outcomes to strategize a successful advertising
                  campaign for your brand.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container-fluid service  pt-5 " style={{ width: "90%" }}>
        <h1
          className="text-center "
          style={{ paddingTop: "30px" }}
          data-aos="fade-up"
          data-aos-delay="100">
          Our Services
        </h1>
        <div
          className="row mx-auto text-center"
          data-aos="fade-up"
          data-aos-delay="200">
          <div className="col-lg-6 col-xl-4 col-md-6 col-sm-12 pt-5 mx-auto text-center">
            <div className="card mx-auto">
              <div className="image">
                <img
                  src="https://www.bigbears.co.in/images/services/BigBears_Services_Digital-Services.jpg"
                  alt=""
                />
              </div>
              <div className="info">
                <h3>Digital Services</h3>
                <p className=" text-gray">
                  <span>Social Media Marketing</span> <br />
                  <span>Social Media Optimization</span> <br />
                  <span>Search Engine Marketing</span> <br />
                  <span>Online Reputation Management</span> <br />
                  <span>Content Marketing</span> <br />
                  <span>Pay Per Click Advertising</span> <br />
                  <span>Analytics</span> <br />
                  <span>Brand Management</span> <br />
                  <span>Email & Mobile Marketing</span> <br />
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-xl-4 col-md-6 col-sm-12 pt-5 ">
            <div className="card  mx-auto">
              <div className="image">
                <img
                  src="https://www.bigbears.co.in/images/services/BigBears_Services_Advertising1.jpg"
                  alt=""
                  style={{ height: "100%", width: "100%" }}
                />
              </div>
              <div className="info">
                <h3>Advertising</h3>
                <p className=" text-extra-light-gray">
                  <span>Print</span> <br />
                  <span>Outdoor Media</span> <br />
                  <span>Indoor Media</span> <br />
                  <span>Point Of Sale</span> <br />
                  <span>Radio</span> <br />
                  <span>Event Branding</span> <br />
                  <span>Corporate Identity</span> <br />
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-xl-4 col-sm-12 pt-5">
            <div className="card  mx-auto">
              <div className="image">
                <img
                  src="https://www.bigbears.co.in/images/services/BigBears_Services_Brand-Strategy.jpg"
                  alt=""
                  style={{ height: "100%", width: "100%" }}
                />
              </div>
              <div className="info">
                <h3>Brand Strategy</h3>
                <p className=" text-extra-light-gray">
                  <span>Brand Positioning</span> <br />
                  <span>Brand Architecture</span> <br />
                  <span>Digital Marketing Strategy</span> <br />
                  <span>Media Strategy</span> <br />
                  <span>Retail Outlet Designs</span> <br />
                  <span>Stall Designs</span> <br />
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section
        className="service2 text-center"
        data-aos="fade-up"
        data-aos-delay="200">
        <h1 className="text-center pt-5">Outdoor & Print Medias</h1>
        <hr
          className="mt-4"
          style={{
            border: "1px solid #4c67ab",
            width: "150px",
            margin: "auto",
            borderRadius: "100px",
          }}
        />

        <div className="container-fluid wrapper2  g-0">
          <div className="row mx-auto text-center">
            <div className="col-lg-6 col-xl-3 col-md-6 col-sm-12 pt-5   g-0">
              <div className="card " style={{ height: "500px" }}>
                <div className="image">
                  <img
                    src="https://www.mindframeindia.com/wp-content/uploads/2023/11/Empire-Centrum-768x535.jpg"
                    alt=""
                  />
                </div>
                <div className="info">
                  <p className=" text-extra-light-gray">
                    Mind Frame India’s hoarding designs are carefully crafted to
                    capture attention and leave a lasting impression.
                  </p>
                  <Link to="/outdoor" style={{ textDecoration: "none" }}>
                    <h3 class="qodef-pli-title entry-title">
                      Showcasing Empire Centrum: Creative Hoarding Design That
                      Stands Out{" "}
                    </h3>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-xl-3 col-md-6 col-sm-12 pt-5   g-0">
              <div className="card  mx-auto" style={{ height: "500px" }}>
                <div className="image">
                  <img
                    src="https://www.mindframeindia.com/wp-content/uploads/2023/11/mg1-2-768x535.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="info">
                  <p class="qodef-pli-excerpt">
                    rafting Unique Hoarding for Metro Grand : A Design
                    Journey...
                  </p>
                  <Link to="/outdoor" style={{ textDecoration: "none" }}>
                    <h3 class="qodef-pli-title entry-title">
                      Metro Grand Hoarding – Real Estate{" "}
                    </h3>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-xl-3 col-md-6 col-sm-12 pt-5   g-0">
              <div className="card  mx-auto" style={{ height: "500px" }}>
                <div className="image">
                  <img
                    src="https://www.mindframeindia.com/wp-content/uploads/2023/11/nesco-hording-768x535.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="info">
                  <p className=" text-extra-light-gray">
                    Nesco Hoardings: Eye-Catching Advertising for Food &amp;
                    Beverage and Hospitality Brands.
                  </p>
                  <Link to="/outdoor" style={{ textDecoration: "none" }}>
                    <h3 class="qodef-pli-title entry-title">
                      Nesco Hoardings – Advertising for Food &amp; Beverages,
                      Hospitality Industry{" "}
                    </h3>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-xl-3 col-md-6 col-sm-12 pt-5   g-0">
              <div className="card " style={{ height: "500px" }}>
                <div className="image">
                  <img
                    src="https://www.mindframeindia.com/wp-content/uploads/2024/05/totscamp.jpg"
                    alt=""
                  />
                </div>
                <div className="info">
                  <p class="qodef-pli-excerpt">
                    Enhancing Tots Couture Week’s Appeal with Thoughtful
                    Hoarding Design...
                  </p>
                  <Link to="/outdoor" style={{ textDecoration: "none" }}>
                    {" "}
                    <h3 class="qodef-pli-title entry-title">
                      Tots Couture Week (Registration Campaign){" "}
                    </h3>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="service2 text-center"
        data-aos="fade-up"
        data-aos-delay="200">
        <h1 className="text-center pt-5">Catalogue Design</h1>
        <hr
          className="mt-5"
          style={{
            border: "1px solid #4c67ab",
            width: "150px",
            margin: "auto",
            borderRadius: "100px",
          }}
        />
        <div className="container-fluid wrapper2  g-0">
          <div className="row mx-auto text-center">
            <div className="col-lg-6 col-xl-3 col-md-6 col-sm-12 pt-5   g-0">
              <div className="card " style={{ height: "500px" }}>
                <div className="image">
                  <img
                    src="https://i.pinimg.com/736x/ba/4e/dc/ba4edc3a545e15bf4e0e7cd453b53b3b.jpg"
                    alt=""
                  />
                </div>
                <div className="info">
                  <p class="qodef-pli-excerpt">
                    Showcasing Earthbased: Creative Catalogue Design That
                    Captures Eyes...
                  </p>
                  <h3 class="qodef-pli-title entry-title">
                    Earthbased Catalogue Design{" "}
                  </h3>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-xl-3 col-md-6 col-sm-12 pt-5   g-0">
              <div className="card  mx-auto" style={{ height: "500px" }}>
                <div className="image">
                  <img
                    src="https://i.pinimg.com/474x/fe/7d/dc/fe7ddcf07882081de1e69f1ff2ac2e9d.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="info">
                  <p class="qodef-pli-excerpt">
                    Sure, stylish fonts look cool, but it’s a fail if customers
                    can’t read the dish names and descriptions easily.
                  </p>
                  <h3 class="qodef-pli-title entry-title">
                    Food Catalogue Design{" "}
                  </h3>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-xl-3 col-md-6 col-sm-12 pt-5   g-0">
              <div className="card  mx-auto" style={{ height: "500px" }}>
                <div className="image">
                  <img
                    src="https://i.pinimg.com/736x/ad/d9/a7/add9a7af7125c9e9cf252b5e8c7076e7.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="info">
                  <p class="qodef-pli-excerpt">
                    My Beauty World Catalogue: Showcasing Beauty in Every
                    Page...
                  </p>
                  <h3 class="qodef-pli-title entry-title">
                    My Beauty World Catalogue Design{" "}
                  </h3>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-xl-3 col-md-6 col-sm-12 pt-5   g-0">
              <div className="card " style={{ height: "500px" }}>
                <div className="image">
                  <img
                    src="https://i.pinimg.com/736x/fe/d1/c9/fed1c9503079e9153aef0d16533f2bec.jpg"
                    alt=""
                  />
                </div>
                <div className="info">
                  <p class="qodef-pli-excerpt">
                    Imperial Decor: Crafting Timeless Catalogue Designs with
                    Style...
                  </p>
                  <h3 class="qodef-pli-title entry-title">
                    Imperial Decor Catalogue Design{" "}
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="service2 text-center"
        data-aos="fade-up"
        data-aos-delay="200">
        <h1 className="text-center pt-5">Packaging Designs</h1>
        <hr
          className="mt-5"
          style={{
            border: "1px solid #4c67ab",
            width: "150px",
            margin: "auto",
            borderRadius: "100px",
          }}
        />
        <div className="container-fluid wrapper2  g-0">
          <div className="row mx-auto text-center">
            <div className="col-lg-6 col-xl-3 col-md-6 col-sm-12 pt-5   g-0">
              <div className="card " style={{ height: "500px" }}>
                <div className="image">
                  <img
                    src="https://i.pinimg.com/736x/bf/b2/15/bfb2154f0173a6d4499896d1a56b19d0.jpg"
                    alt=""
                  />
                </div>
                <div className="info">
                  <p class="qodef-pli-excerpt">
                    Creative Packaging Design for Mysticity: Making a Lasting
                    Impression...
                  </p>
                  <h3 class="qodef-pli-title entry-title">
                    Mysticity Packaging Design{" "}
                  </h3>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-xl-3 col-md-6 col-sm-12 pt-5   g-0">
              <div className="card  mx-auto" style={{ height: "500px" }}>
                <div className="image">
                  <img
                    src="https://i.pinimg.com/474x/7f/ce/f2/7fcef2f15f05110743f96754492f060d.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="info">
                  <p class="qodef-pli-excerpt">
                    Creative Packaging Design for Sqiinful...
                  </p>
                  <h3 class="qodef-pli-title entry-title">
                    Sqiinful Packaging Design{" "}
                  </h3>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-xl-3 col-sm-12 pt-5   g-0">
              <div className="card  mx-auto" style={{ height: "500px" }}>
                <div className="image">
                  <img
                    src="https://i.pinimg.com/736x/f9/31/e2/f931e25faea8ec9163ad6004b87a2e71.jpg"
                    alt=""
                    style={{ height: "100%", width: "100%" }}
                  />
                </div>
                <div className="info">
                  <p class="qodef-pli-excerpt">
                    Bringing JGF’s Vision to Life Through Packaging Design...
                  </p>
                  <h3 class="qodef-pli-title entry-title">
                    JGF Packaging Design{" "}
                  </h3>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-xl-3 col-md-6 col-sm-12 pt-5   g-0">
              <div className="card " style={{ height: "500px" }}>
                <div className="image">
                  <img
                    src="https://i.pinimg.com/736x/3c/46/9e/3c469e13595fef42014651f325ebd162.jpg"
                    alt=""
                  />
                </div>
                <div className="info">
                  <p class="qodef-pli-excerpt">
                    Oishi Oishi Packaging Design: Bringing Flavor to Life with
                    Every Box...
                  </p>
                  <h3 class="qodef-pli-title entry-title">
                    Oishi oishi Packaging Design{" "}
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="box-item container pt-5">
          <div className="row">
            <div
              className="col-lg-6 text-center pt-5"
              data-aos="fade-up"
              data-aos-delay="100">
              <img
                src="https://www.bigbears.co.in/images/digital_marketing.png"
                alt=""
              />
              <h2>
                DIGITAL MARKETING <br /> WITH A CREATIVE EDGE
              </h2>
              <p>
                Experienced Leadership Team of creative and digital marketing
                experts hailing from topnotch global organizations
              </p>
            </div>

            <div
              className="col-lg-6 text-center pt-5"
              data-aos="fade-up"
              data-aos-delay="200">
              <img src="https://www.bigbears.co.in/images/awards.png" alt="" />
              <h2>AWARDS</h2>
              <p>
                Won numerous awards in Advertising and Digital Marketing,
                showcasing an amazing creative potential
              </p>
            </div>
            <div
              className="col-lg-6 text-center pt-5"
              data-aos="fade-up"
              data-aos-delay="100">
              <img src="https://www.bigbears.co.in/images/happy.png" alt="" />
              <h2>HAPPY CLIENTS</h2>
              <p>
                An amazing client portfolio sustained by long-term relationships
                as value-add partners
              </p>
            </div>

            <div
              className="col-lg-6 text-center pt-5"
              data-aos="fade-up"
              data-aos-delay="200">
              <img src="https://www.bigbears.co.in/images/brand.png" alt="" />
              <h2>BRAND LAUNCH EXPERTS</h2>
              <p>
                Highly reputed for successfully launching new brands while being
                a growth catalyst for existing brands
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
