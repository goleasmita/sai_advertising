import React from "react";

export default function About() {
  return (
    <div style={{ marginBottom: "50px" }}>
      <div
        className="container-fluid about text-center"
        style={{ width: "85%", paddingTop: "160px" }}
        data-aos="fade-up"
        data-aos-delay="100">
        <h1>About Us</h1>
        <hr
          style={{
            border: "1px solid rgb(34, 47, 137)",
            width: "200px",
            margin: "auto",
            marginBottom: "60px",
          }}
        />
        <p>
          Creativity without strategy is called art, creative with strategy is
          called advertising”
        </p>
        <br />
        <p>
          At Sai Advertisement, creativity isn't just a skill — it's our way of
          life. Founded on the belief that powerful ideas can transform brands,
          we are a full-service advertising agency passionate about bringing
          visions to life. From bold campaigns to strategic storytelling, we
          blend innovation, design, and strategy to craft messages that connect,
          inspire, and drive results. Our team of creative thinkers, designers,
          strategists, and digital experts work closely with clients to
          understand their unique voice and bring it to the forefront of today's
          dynamic market.
        </p>{" "}
        <br />
        <p>
          Whether you're building your brand from scratch or looking to spark
          new growth, we're here to make every moment unforgettable.
        </p>
      </div>

      <section className="vision-main">
        <div
          className="container-fluid vision "
          style={{ width: "85%", paddingTop: "90px" }}>
          <h5 data-aos="fade-up" data-aos-delay="100">
            Our Values
          </h5>
          <h1 data-aos="fade-up" data-aos-delay="200">
            The Choice of Every Entrepreneur
          </h1>
          <div className="row">
            <div className="col-lg-4" data-aos="fade-up" data-aos-delay="100">
              <img
                src="https://askproject.net/brance/wp-content/uploads/sites/134/2023/03/icon_1.png"
                alt=""
                style={{ width: "100px", height: "100px" }}
              />
              <h3>Our Vision</h3>
              <p>
                Our vision lies in creating a subtle marketplace for all
                big-small businesses by providing win-win opportunities in the
                digital world.
              </p>
            </div>

            <div className="col-lg-4" data-aos="fade-up" data-aos-delay="200">
              <img
                src="https://askproject.net/brance/wp-content/uploads/sites/134/2023/03/icon_2.png"
                alt=""
                style={{ width: "100px", height: "100px" }}
              />
              <h3>Our Mission</h3>
              <p>
                Our mission is to become a leading Advertising Agency for the
                top global brands in the market.
              </p>
            </div>

            <div className="col-lg-4" data-aos="fade-up" data-aos-delay="100">
              <img
                src="https://askproject.net/brance/wp-content/uploads/sites/134/2023/03/icon_4.png"
                alt=""
                style={{ width: "100px", height: "100px" }}
              />
              <h3>Our Commitment</h3>
              <p>
                Our Commitment is to give value to your business and help you
                soar beyond the horizons of success.
              </p>
            </div>

            <div className="col-lg-4" data-aos="fade-up" data-aos-delay="200">
              <img
                src="https://askproject.net/brance/wp-content/uploads/sites/134/2023/03/icon_6.png"
                alt=""
                style={{ width: "100px", height: "100px" }}
              />
              <h3>Trusted Service</h3>
              <p>
                Our rich experience spans Product and Services Brands, Corporate
                Communication, and Recruitment Advertising at National and
                International levels.
              </p>
            </div>

            <div className="col-lg-4" data-aos="fade-up" data-aos-delay="100">
              <img
                src="https://askproject.net/brance/wp-content/uploads/sites/134/2023/03/icon_3.png"
                alt=""
                style={{ width: "100px", height: "100px" }}
              />
              <h3>Partnership</h3>
              <p>
                Our Digital campaigns are powerful because we don't see Digital
                Media as a mere extension of Traditional Media.
              </p>
            </div>

            <div className="col-lg-4 " data-aos="fade-up" data-aos-delay="200">
              <img
                src="https://askproject.net/brance/wp-content/uploads/sites/134/2023/03/icon_5.png"
                alt=""
                style={{ width: "100px", height: "100px" }}
              />
              <h3>Original Always!</h3>
              <p>
                Sai Advertisement is a creativity-led agency. Powerful and
                original ideas are our strength.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
