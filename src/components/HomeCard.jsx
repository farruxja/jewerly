import React from 'react'
import { NavLink } from 'react-router-dom'

function HomeCard({rasm, nom, price}) {
  return (
    <div className='card'>

      <div className="card__img">
        <img src={rasm} alt="" />
         <div className="card__link">
         <NavLink to="/product"> ADD TO CART</NavLink>
         </div>
      </div>

      <h5>{nom}</h5>

      <span>{price}</span>



      
    </div>
  )
}

export default HomeCard
