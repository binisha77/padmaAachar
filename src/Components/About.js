import React from "react";
import AboutBackground from "../Assets/about-background.png";
import AboutBackgroundImage from "../Assets/about-background-image.png";
import { BsFillPlayCircleFill } from "react-icons/bs";

const About = () => {
  return (
    <div className="about-section-container">
      <div className="about-background-image-container">
        <img src={AboutBackground} alt="" />
      </div>
      <div className="about-section-image-container">
        <img src={AboutBackgroundImage} alt="" />
      </div>
      <div className="about-section-text-container">
        <p className="primary-subheading">About</p>
        <h1 className="primary-heading">
          Aachar: A Taste of Tradition
        </h1>
        <p className="primary-text">
         Aachar is a popular Nepali condiment made from pickled vegetables and fruits, typically preserved in a mixture of spices, oil, and vinegar. It is known for its tangy, spicy, and flavorful taste, and is often used as a side dish or accompaniment to meals.
        </p>
        <p className="primary-text">
          Aachar is a staple in Nepali cuisine and is enjoyed by people of all ages. It is often made at home using traditional recipes passed down through generations, but it is also widely available in markets and restaurants throughout Nepal. There are many different varieties of aachar, each with its own unique flavor and ingredients, such as mango aachar, lemon aachar, and mixed vegetable aachar.
        </p>
        <p className="primary-text">
          Aachar is not just a condiment; it is a cultural symbol that represents the rich culinary heritage of Nepal. It is often served during festivals, family gatherings, and special occasions, bringing people together to enjoy the bold flavors of this beloved dish.
        </p>
        <div className="about-buttons-container">
          <button className="secondary-button">Learn More</button>
          <button className="watch-video-button">
            <BsFillPlayCircleFill /> Watch Video
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;