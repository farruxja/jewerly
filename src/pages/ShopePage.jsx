import React, { useState } from 'react'
import '../style/shoppage.css'
import lupa from '../img/lupa.png'
import fil from '../img/filter.png'
import HomeCard from '../components/HomeCard'

import rasm1 from '../img/card1.png'
import rasm2 from '../img/card2.png'
import rasm3 from '../img/card3.png'
import rasm4 from '../img/card4.png'
import rasm5 from '../img/card5.png'
import rasm6 from '../img/card6.png'
import thre from '../img/thre.png'
import ser from '../img/sear.png'

function ShopePage() {

  function openFil(){
    document.querySelector('.fil').classList.add("showed")
  }
  function xremove(){
    document.querySelector(".fil").classList.remove("showed")
  }

  const [ison, setIson]= useState(false)

  const[sec, setSec]= useState(false)

  const handleSec=()=>{
    setSec(!sec)
  }
  const handleToggle =()=>{
    setIson(!ison)
  }


  return (
    <div className='shop'>
      <div className="container">
      <div className="ser">
          <img src={ser} alt="" />
          <input type="text" placeholder='Search' />
        </div>
      </div>

     <div className="shop__top">
            <h2>Shop</h2>
            <div className="fil__ter">
              <img src={thre} alt=""  onClick={openFil}/>
              <h6>Filter</h6>

            </div>
          </div>

      <div className="container">
     


        <div className="fil">
          <div className="rem" onClick={xremove}>
            X


            
          </div>
          <div className="inbot">
            <input type="text"  placeholder='Search...'/>
            <img src={lupa} alt="" />
            </div>
            <select > 
              <option >Shop By </option>
              <option >1</option>
            </select>
            <select name='Shop By '> 
              <option >Sort By</option>
              <option >2</option>
            </select>

            <div className="filter">
              <img src={fil} alt="" />
             <div className="filter__wrap">
             <span>Price: $40 - $180</span>
             <h6>Filter</h6>
             </div>

            </div>

            <div className="btn">
              <div className="btn1">
                <h5>On sale</h5>
                <button className={ison ? 'btn__clik': 'cliker'} onClick={handleToggle} > 
                 <div className="doira" >
                  
                  </div></button>
              </div>
              <div  className='btn2'>
                <h5>On sale</h5>
                <button className={sec ? 'btn__clik' : 'cliker'} onClick={handleSec} > 
                 <div className="doira" >


                  </div></button>
              </div>
            </div>
        </div>
        <div className="shop__wrap">


        
          <div className="shop__left">
            <h1>Shop The Latest</h1>

            <div className="inbot">
            <input type="text"  placeholder='Search...'/>
            <img src={lupa} alt="" />
            </div>
            <select > 
              <option >Shop By </option>
              <option >1</option>
            </select>
            <select name='Shop By '> 
              <option >Sort By</option>
              <option >2</option>
            </select>

            <div className="filter">
              <img src={fil} alt="" />
             <div className="filter__wrap">
             <span>Price: $40 - $180</span>
             <h6>Filter</h6>
             </div>

            </div>

            <div className="btn">
              <div className="btn1">
                <h5>On sale</h5>
                <button className={ison ? 'btn__clik': 'cliker'} onClick={handleToggle} > 
                 <div className="doira" >
                  
                  </div></button>
              </div>
              <div  className='btn2'>
                <h5>On sale</h5>
                <button className={sec ? 'btn__clik' : 'cliker'} onClick={handleSec} > 
                 <div className="doira" >


                  </div></button>
              </div>
            </div>
          </div>
          <div className="shop__right">
          <HomeCard rasm={rasm1} nom="Lira Earrings" price="$ 20,00" />
          <HomeCard rasm={rasm2} nom="Hal Earrings" price="$ 25,00" />
          <HomeCard rasm={rasm3} nom="Kaede Hair Pin Set Of 3 " price="$ 30,00" />
          <HomeCard rasm={rasm4} nom="Hair Pin Set of 3 " price="$ 30,00" />
          <HomeCard rasm={rasm5} nom="Plaine Necklace" price="$ 19,00" />
          <HomeCard rasm={rasm6} nom="Yuki Hair Pin Set of 3" price="$ 29,00" />
          </div>
        </div>
      </div>
        
      
    </div>
  )
}

export default ShopePage
