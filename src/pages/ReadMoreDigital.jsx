import React from "react";
import { IoKeySharp } from "react-icons/io5";
import { TbHandLoveYou } from "react-icons/tb";
import { FaGlobe } from "react-icons/fa";
import { SiQzone } from "react-icons/si";

export default function ReadMoreDigital() {
  return (
    <div>
      <div
        className="read-more pt-5"
        style={{ background: "rgb(206, 217, 241)", paddingBottom: "260px" }}>
        <h1
          data-aos="fade-up"
          data-aos-delay="100"
          className="text-center "
          style={{ fontWeight: "700", paddingTop: "120px" }}>
          DIGITAL BRANDING
        </h1>
        <hr
          data-aos="fade-up"
          data-aos-delay="200"
          style={{
            width: "200px",
            border: "1px solid #4c67ab",
            margin: "auto",
            marginBottom: "90px",
          }}
        />
        <div
          className="container-fluid pt-4"
          data-aos="fade-up"
          data-aos-delay="100"
          style={{ width: "75%" }}>
          <div className="row">
            <div className="col-sm-2 col-lg-1 col-md-12 text-center">
              <span>
                <FaGlobe style={{ fontSize: "56px" }} />
              </span>
            </div>
            <div className="col-sm-10 col-lg-11 col-md-12">
              <h4>Digital Services</h4>
              <p>
                Our Digital Services include online promotions and contests,
                Social Media Marketing (on FB, LinkedIn, and Twitter), Social
                Media Optimization (SMO managing pages, Response Management, and
                Hygiene Management), Brand Management, email and Mobile
                Marketing, Website Development, Search Engine Marketing (SEM
                includes paid promotions on Google and websites linked to Google
                with relevance to Keywords), Online Reputation Management (ORM),
                Content Marketing, Pay Per Click Advertising (PPC), and more.
              </p>
            </div>
            <div className="col-sm-2 col-lg-1 col-md-12 text-center">
              <span>
                <TbHandLoveYou style={{ fontSize: "56px" }} />
              </span>
            </div>
            <div className="col-sm-10 col-lg-11 col-md-12">
              <h4>Analytics that Rock!</h4>
              <p>
                Our Competitor Analysis is thorough, revealing how competitors
                are performing, where do they rank in Google Search, number of
                visits to their website, what strategy they are following.
                Analyzing their media spread is also very important, especially
                where are they advertising? Is it Google, websites, FB, Mobile
                Gaming, You Tube, LinkedIn, Twitter, Instagram or elsewhere?
                Arriving at the right answer helps us leverage a brand in the
                right social media space.
              </p>
            </div>
            <div className="col-sm-2 col-lg-1 col-md-12 text-center">
              <span>
                <IoKeySharp style={{ fontSize: "56px" }} />
              </span>
            </div>
            <div className="col-sm-10 col-lg-11 col-md-12">
              <h4>Keywords that Work!</h4>
              <p>
                Sai Advertisement Keywords Analysis team includes Digital
                Marketing experts, award-winning writers, and keen analysts. We
                also consult experts from the client’s side, to understand their
                business better. Thus our Organic Search Engine Optimization is
                more accurate, making a real difference to our client’s brands.
              </p>
            </div>
            <div className="col-sm-2 col-lg-1 col-md-12 text-center">
              <span>
                <SiQzone style={{ fontSize: "56px" }} />
              </span>
            </div>
            <div className="col-sm-10 col-lg-11 col-md-12">
              <h4>The Goldilocks Zone</h4>
              <p>
                We can come up with the best Digital Plans for our clients
                because we do our homework. Every brand, every client has a
                unique requirement. Which Social media platform suits the brand
                best? Which platform to switch to from an existing one that is
                not giving the desired results? Where to invest and how much? We
                have the answer to these questions, thanks to our rich
                experience and Digital research capabilities.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
