
import logo from '../img/SHOPPE.png';
import lup from '../img/lupa.png';
import shop from '../img/shop__kaleska.png';
import peop from '../img/people.png';
import { NavLink, useLocation } from 'react-router-dom';
import bur from '../img/bur.png';


function Header() {
    const location = useLocation();
    const head = location.pathname !== "/";


 

    function openModal() {
        document.querySelector(".modal").classList.add("show");
    }
    function xremove() {
        document.querySelector(".modal").classList.remove("show");
    }

    return (
        <div className="header">
            <div className="modal">
                <button onClick={xremove}>Close</button>

                           <div className="modal__con">
                           <NavLink to="/shop">Shop</NavLink>
                            <NavLink to="/blog">Blog</NavLink>
                            <NavLink to="/about">Our Story</NavLink>
                           </div>
                {/* Modal content here */}
            </div>

           
            <div className="container">
                <div className="header__bur">
                    <NavLink to="/"><img src={logo} alt="" /></NavLink>
                    <div className="head__bur__right">
                        <NavLink to="product"><img src={shop} alt="" /></NavLink>
                        <div onClick={openModal}>
                            <img src={bur} alt="" />
                        </div>
                    </div>
                </div>
                <div className={`header__wrapper ${head ? 'head__bor' : ''}`}>
                    <div className="header__logo">
                        <NavLink to="/"><img src={logo} alt="" /></NavLink>
                    </div>
                    <div className="header__contant">
                        <div className="header__nav">
                            <NavLink to="/shop">Shop</NavLink>
                            <NavLink to="/blog">Blog</NavLink>
                            <NavLink to="/about">Our Story</NavLink>
                            <div className="chziq"></div>
                            <NavLink to="/bcard"><img src={lup} alt="" /></NavLink>
                            <NavLink to="/product"><img src={shop} alt="" /></NavLink>
                            <NavLink to="/login"><img src={peop} alt="" /></NavLink>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Header;
