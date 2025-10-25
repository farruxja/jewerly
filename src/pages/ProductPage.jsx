import React from 'react'
import HomeCard from '../components/HomeCard'
import '../style/product.css'

import rasm2 from '../img/card2.png'
import rasm3 from '../img/card3.png'
import rasm5 from '../img/card5.png'

function ProductPage() {
  return (
    <div className='product'>
      <div className="container">
       <section className="prod__bot">
       <div className="li__wrap">
          <li>Description</li>
          <li>Aditional information</li>
          <li>Reviews(0)</li>
        </div>

        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam placerat, augue a volutpat hendrerit, sapien tortor faucibus augue, a maximus elit ex vitae libero. Sed quis mauris eget arcu facilisis consequat sed eu felis. Nunc sed porta augue. Morbi porta tempor odio, in molestie diam bibendum sed. </p>



        <h5 className='prod__bot__h5'>Similar Items</h5>

        <div className="prod__bot__wrap">
        <HomeCard rasm={rasm2} nom="Hal Earrings" price="$ 25,00" />
          <HomeCard rasm={rasm3} nom="Kaede Hair Pin Set Of 3 " price="$ 30,00" />
          <HomeCard rasm={rasm5} nom="Plaine Necklace" price="$ 19,00" />
        </div>

       </section>
      </div>
       
        
      
    </div>
  )
}

export default ProductPage
