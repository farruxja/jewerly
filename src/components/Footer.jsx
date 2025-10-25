import React from 'react'
import { NavLink } from 'react-router-dom'
import ong from '../img/ong_ga.png'
import lofo from '../img/logos.png'
import phono from '../img/phone__logo.png'

function Footer() {
  return (
    <div className='footer'>
      <div className="container">


        <div className="footer__phone">
        <div className="puler">
            <input type="text" placeholder='Give an email, get the newsletter.' />
            <img src={ong} alt="" />

          </div>

          <div className="chek">
            <input type="checkbox"  />
            <h6>I agree to the website’s terms and conditions</h6>
          </div>

          <div className="foot__phone">
            <li>CONTACT</li>
            <li>TERMS OF SERVICES</li>
            <li>SHIPPING AND RETURNS</li>
            
          </div>

          <div className="phone__logo">
            <h5>Follow us</h5>
            <div className="chop">

            </div>
            <img src={phono} alt="" />


          </div>
          <div className="fooT__bot">
            <span>© 2021 Shelly.</span>
            <NavLink>Terms of use </NavLink>
            <span>and   </span>
            <NavLink to="pol">privacy policy.</NavLink>
          </div>

        </div>


















      <div className="footer__wrapper">
        <div className="footer__left">
          <div className="foot__left__con">
            <li>CONTACT</li>
            <li>TERMS OF SERVICES</li>
            <li>SHIPPING AND RETURNS</li>
            
          </div>
          <div className="fooT__bot">
            <span>© 2021 Shelly.</span>
            <NavLink>Terms of use </NavLink>
            <span>and   </span>
            <NavLink to="pol">privacy policy.</NavLink>
          </div>

        </div>

        <div className="footer__right">
        <div className="in">
            <input type="text" placeholder='Give an email, get the newsletter.' />
            <img src={ong} alt="" />

          </div>
          <img src={lofo} alt=""  className='logo'/>
        </div>
      </div>
      </div>
        
      
    </div>
  )
}

export default Footer
