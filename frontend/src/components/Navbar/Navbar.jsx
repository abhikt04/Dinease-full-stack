import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';
import { assets } from '../../assets/asset';
import { useAppContext } from '../../context/AppContext';

const Navbar = () => {
  const location = useLocation();
  const menuRef = useRef();
  const { token, user } = useAppContext(); // Get token and user data from context

  const [menu, setMenu] = useState(localStorage.getItem("selectedMenu") || "home");

  useEffect(() => {
    localStorage.setItem("selectedMenu", menu);
  }, [menu]);

  useEffect(() => {
    const path = location.pathname;
    if (path === "/") setMenu("home");
    else if (path.includes("menu")) setMenu("menu");
    else if (path.includes("offers")) setMenu("offers");
    else if (path.includes("service")) setMenu("service");
    else if (path.includes("about")) setMenu("about");
  }, [location]);

  const toggleDropdown = () => {
    menuRef.current.classList.toggle('nav-menu-visible');
  };

  return (
    <div className='navbar' style={{ backgroundColor: menu === "home" ? "#E6F7FF" : "#FFFFFF" }}>
      <div className="nav-logo">
        <img src={assets.logo} alt='Logo' />
      </div>

      <img 
        className='nav-dropdown'  
        onClick={toggleDropdown}  
        src={assets.Dropdown} 
        alt="Dropdown Menu" 
      />

      <ul ref={menuRef} className="nav-menu">
        <li onClick={() => setMenu("home")}><Link to='/' className={menu === "home" ? "active" : ""}>Home</Link></li>
        <li onClick={() => setMenu("menu")}><Link to='/menu' className={menu === "menu" ? "active" : ""}>Menu</Link></li>
        <li onClick={() => setMenu("offers")}><Link to='/offers' className={menu === "offers" ? "active" : ""}>Offers</Link></li>
        <li onClick={() => setMenu("service")}><Link to='/service' className={menu === "service" ? "active" : ""}>Service</Link></li>
        <li onClick={() => setMenu("about")}><Link to='/about' className={menu === "about" ? "active" : ""}>About Us</Link></li>

        {/* Mobile Icons */}
        <div className="navc">
          <li><Link to='/cart'><img src={assets.cart} alt='Cart' className="nav-icon" /></Link></li>
          <li><Link to={token ? '/profile' : '/login'}>
            <img 
              src={token && user?.profileImage ? user.profileImage : assets.Profile} 
              alt='Profile' 
              className="nav-icon" 
              style={{ borderRadius: '50%', objectFit: 'cover' }}
              onError={(e) => { e.target.src = assets.Profile }} // fallback if image fails
            />
          </Link></li>
        </div>
      </ul>

      {/* Desktop Icons */}
      <div className="nav-icons">
        <Link to='/cart'><img src={assets.cart} alt='Cart' className="nav-icon" /></Link>
        <Link to={token ? '/profile' : '/login'}>
          <img 
            src={token && user?.profileImage ? user.profileImage : assets.Profile} 
            alt='Profile' 
            className="nav-icon" 
            style={{ borderRadius: '50%', objectFit: 'cover' }}
            onError={(e) => { e.target.src = assets.Profile }} // fallback if image fails
          />
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
