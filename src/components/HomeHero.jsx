import React from 'react'
import ser from '../img/sear.png'

import { Swiper, SwiperSlide } from 'swiper/react';

import opa from '../img/opa.png'

import { NavLink } from 'react-router-dom';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
function HomeHero() {
  return (
    <div className='homehero'>

      <div className="container">


        <div className="ser">
          <img src={ser} alt="" />
          <input type="text" placeholder='Search' />
        </div>



      <Swiper
        
       
        pagination={{
          clickable: true,
        }}loop={true}
        
        modules={[Pagination]}
        className="mySwiper"  
      >
        <SwiperSlide >  <div className="hero__swip" style={{backgroundImage:`url${opa}`}}>

          <h2 className='hor'>
          Gold big hoops 
          </h2>
          <h2>$ 68,00</h2>

         <NavLink to="/product"> <button>vIEW pRODUCT</button></NavLink>


          
          </div></SwiperSlide>
        <SwiperSlide >  <div className="hero__swip" style={{backgroundImage:`url${opa}`}}>

          <h2 className='hor' >
          Gold big hoops 
          </h2>
          <h2>$ 68,00</h2>

         <NavLink to="/product"> <button>vIEW pRODUCT</button></NavLink>


          
          </div></SwiperSlide>
        <SwiperSlide >  <div className="hero__swip" style={{backgroundImage:`url${opa}`}}>

          <h2 className='hor'>
          Gold big hoops 
          </h2>
          <h2>$ 68,00</h2>

         <NavLink to="/product"> <button>View Product</button></NavLink>


          
          </div></SwiperSlide>
      
        
      </Swiper>

        
      </div>


    
      
    </div>
  )
}

export default HomeHero
