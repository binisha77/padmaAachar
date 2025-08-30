

import React from 'react'
import Navbar from './Navbar'

import BannerImage from '../Assets/kanya.jpg'
import {FiArrowRight} from 'react-icons/fi'

const Home = () => {
  return (
    <div className='home-container'>
      <Navbar />
      <div className='home-banner-container'>
        <div className='home-banner-image-container'>
     
      </div>
      <div className='home-text-section'>
        <h1 className='primary-heading'>We Serve The Best And Freshest Pickles</h1>
        <p className='primary-text'>
          healthy pickles made with fresh ingredients and traditional
           recipes. Our pickles are packed with flavor and nutrients, 
           making them the perfect addition to any meal.
          </p>
               <button className="secondary-button">
            Order Now <FiArrowRight />{" "}
          </button>
        </div>
        <div className="home-image-section">
          <img src={BannerImage} alt="" />
        </div>
    </div>
    </div>
    
  )
}

export default Home