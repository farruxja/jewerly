import React from 'react'
import HomeHero from '../components/HomeHero'
import { NavLink } from 'react-router-dom'
import HomeCard from '../components/HomeCard'

import rasm1 from '../img/card1.png'
import rasm2 from '../img/card2.png'
import rasm3 from '../img/card3.png'
import rasm4 from '../img/card4.png'
import rasm5 from '../img/card5.png'
import rasm6 from '../img/card6.png'



function HomePage() {
  return (
    <div className='home'> 
    <HomeHero/>
    <section className='home__cards'>

      <div className="container">
        <div className="cards__top__wrap">
          <h4>Shop The Latest</h4>

          <NavLink to="/shop">View All</NavLink>
        </div>

        <div className="cards__wrappper">

          <HomeCard rasm={rasm1} nom="Lira Earrings" price="$ 20,00" />
          <HomeCard rasm={rasm2} nom="Hal Earrings" price="$ 25,00" />
          <HomeCard rasm={rasm3} nom="Kaede Hair Pin Set Of 3 " price="$ 30,00" />
          <HomeCard rasm={rasm4} nom="Hair Pin Set of 3 " price="$ 30,00" />
          <HomeCard rasm={rasm5} nom="Plaine Necklace" price="$ 19,00" />
          <HomeCard rasm={rasm6} nom="Yuki Hair Pin Set of 3" price="$ 29,00" />
        

        </div>
      </div>
        
    </section>
      
    </div>
  )
}

export default HomePage
