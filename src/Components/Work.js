import React from "react";
import PickAchar from "../Assets/pick-meals-image.png";
import Chooseachar from "../Assets/choose-image.png";
import DeliveryAchar from "../Assets/delivery-image.png";

const Work = () => {
  const workInfoData = [
    {
      image: PickAchar,
      title: "Pick Achar",
      text: "time and hassle of meal planning. Our service offers a wide variety of delicious and healthy pickles to choose from, all made with fresh ingredients and traditional recipes.",
    },
    {
      image: Chooseachar,
      title: "Choose How Often",
      text: "You can choose how often you want to receive your pickles, whether it's weekly, bi-weekly, or monthly. This flexibility allows you to customize your subscription to fit your needs and preferences.",
    },
    {
      image: DeliveryAchar,
      title: "Fast Deliveries",
      text: "Our delivery service ensures that your pickles arrive fresh and on time, so you can enjoy them at their best."
    },
  ];
  return (
    <div className="work-section-wrapper">
      <div className="work-section-top">
        <p className="primary-subheading">Work</p>
        <h1 className="primary-heading">How It Works</h1>
        <p className="primary-text">
          Our process is simple and convenient, allowing you to enjoy your favorite pickles without any hassle.
        </p>
      </div>
      <div className="work-section-bottom">
        {workInfoData.map((data) => (
          <div className="work-section-info" key={data.title}>
            <div className="info-boxes-img-container">
              <img src={data.image} alt="" />
            </div>
            <h2>{data.title}</h2>
            <p>{data.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Work;