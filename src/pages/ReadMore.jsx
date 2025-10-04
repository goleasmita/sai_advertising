import React from "react";
import { FaGlobe } from "react-icons/fa";
import { TbView360Number } from "react-icons/tb";
import { IoMdBeer } from "react-icons/io";
import { FaSnapchatGhost } from "react-icons/fa";

export default function ReadMore() {
  return (
    <div
      className="read-more pt-5"
      style={{ background: "rgb(206, 217, 241)", paddingBottom: "260px" }}>
      <h1
        data-aos="fade-up"
        data-aos-delay="100"
        className="text-center "
        style={{ fontWeight: "700", paddingTop: "120px" }}>
        ADVERTISING & BRANDING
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
            <h4>Creative Services</h4>
            <p>
              Our services include Advertising and Branding through conventional
              channels like Print, Outdoors, Point Of Sale, and Electronic
              Media. Again, Internal Branding is one of our key strengths where
              our clients include Retail Giants, Entertainment Companies,
              Hospitality Clients, and others. Furthermore, Corporate Identity
              creation is one of our other fortes where our work has won awards
              including the ‘Best Logo’ at ADEX Awards! Last but not least, we
              have a rich experience in Recruitment Advertising, having handled
              multinationals and IT giants.
            </p>
          </div>
          <div className="col-sm-2 col-lg-1 col-md-12 text-center">
            <span>
              <TbView360Number style={{ fontSize: "56px" }} />
            </span>
          </div>
          <div className="col-sm-10 col-lg-11 col-md-12">
            <h4>Rubber Band is the New 3600</h4>
            <p>
              Advertising has moved on from communications integration to
              channel neutrality. It was the ‘magic thread’ that connected the
              Big Idea across media. Now, it is the age of the rubber band where
              each media has a novel approach in communicating the idea. Sai
              Advertisement is a unique combination of talent from Advertising
              and Digital Marketing to Design, which brings to life Big Ideas
              irrespective of the medium.
            </p>
          </div>
          <div className="col-sm-2 col-lg-1 col-md-12 text-center">
            <span>
              <IoMdBeer style={{ fontSize: "56px" }} />
            </span>
          </div>
          <div className="col-sm-10 col-lg-11 col-md-12">
            <h4>Over a Chilled ‘Bear’</h4>
            <p>
              How many people pronounce ‘Bear’ as ‘Beer’? Well, take a poll in
              India and the Beer-Bear-pronouncers will win by a huge margin!
              Here, we are discussing local trends. We have a keen understanding
              of Indian markets, which are not only geographically divided but
              also diverse in Language, values, customs, and trends. Emotional
              touch points like sports, films, or festivities, vary from State
              to State. Say, a Global brand that wants to advertise in a certain
              State in India, and is looking for a brand ambassador must know
              whether cricket, soccer, or kabaddi is popular there.
            </p>
          </div>
          <div className="col-sm-2 col-lg-1 col-md-12 text-center">
            <span>
              <FaSnapchatGhost style={{ fontSize: "56px" }} />
            </span>
          </div>
          <div className="col-sm-10 col-lg-11 col-md-12">
            <h4>The Fear of Good!</h4>
            <p>
              Sai Advertisement is all about brilliant ideas that work! We
              believe in: “Good is the enemy of the great.” Be it Traditional
              Media or Digital media, it is the big idea that moves our client’s
              business from good to great. Our quality work differentiates us in
              the clutter and converts to brand value. To sustain a Digital
              Marketing Plan you must have a strong creative campaign.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
