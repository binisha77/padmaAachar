import React from "react";
import ProfilePic from "../Assets/sovithaimage.png";
import { AiFillStar } from "react-icons/ai";

const Testimonial = () => {
  return (
    <div className="work-section-wrapper">
      <div className="work-section-top">
        <p className="primary-subheading">Testimonial</p>
        <h1 className="primary-heading">What They Are Saying</h1>
        <p className="primary-text">
          We value our customers' feedback and are proud to share their positive experiences with our pickle delivery service. Here are some testimonials from our satisfied customers:
        </p>
      </div>
      <div className="testimonial-section-bottom">
        <img src={ProfilePic} alt="" />
        <p>
          I recently tried the pickle delivery service and was blown away by the quality and flavor of the pickles. Highly recommend!
        </p>
        <div className="testimonials-stars-container">
          <AiFillStar />
          <AiFillStar />
          <AiFillStar />
          <AiFillStar />
          <AiFillStar />
        </div>
        <h2>Sovitha khadka</h2>
      </div>
    </div>
  );
};

export default Testimonial;