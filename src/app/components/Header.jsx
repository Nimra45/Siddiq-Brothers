"use client";
import React, { useState, useEffect } from "react";
import './Header.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faMagnifyingGlass, 
  faShoppingCart, 
  faXmark, 
  faBars 
} from '@fortawesome/free-solid-svg-icons';
import { 
  faInstagram, 
  faFacebookF, 
  faTiktok, 
  faLinkedinIn 
} from '@fortawesome/free-brands-svg-icons';

export default function Header() {
  const [isMobile, setIsMobile] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  // ✅ NEW: menu drawer state
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <header className="header">
        <div className="header-container">

          {/* Left: Hamburger + Social Icons */}
          <div className="left-section">
            <button className="hamburger-btn" onClick={() => setMenuOpen(true)}>
              <FontAwesomeIcon icon={faBars} />
            </button>

            {/* Social Icons (desktop only) */}
            {!isMobile && (
              <div className="social-icons">
                <FontAwesomeIcon icon={faInstagram} />
                <FontAwesomeIcon icon={faFacebookF} />
                <FontAwesomeIcon icon={faTiktok} />
                <FontAwesomeIcon icon={faLinkedinIn} />
              </div>
            )}
          </div>

          {/* Center: Logo + Brand */}
          <div className="logo-brand-center">
            <img src="/Logo.png" alt="Logo" className="logo" />
            <span className="brand-name">Siddiq Brothers</span>
          </div>

          {/* Right Section */}
          <div className="right-section">
            {/* Desktop Search */}
            {!isMobile && (
              <div className="aesthetic-search">
                <input type="text" placeholder="Search products..." />
                <button className="search-btn">
                  <FontAwesomeIcon icon={faMagnifyingGlass} />
                </button>
              </div>
            )}

            {/* Mobile Search Button */}
            {isMobile && (
              <button
                className="mobile-search-btn"
                onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
              >
                <FontAwesomeIcon icon={faMagnifyingGlass} />
              </button>
            )}

            {/* Cart Icon */}
            <div className="cart-icon" onClick={() => setCartOpen(true)}>
              <FontAwesomeIcon icon={faShoppingCart} />
            </div>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {isMobile && mobileSearchOpen && (
          <div className="mobile-search-wrapper">
            <div className="mobile-search-bar">
              <input type="text" placeholder="Search products..." />
              <button
                className="mobile-search-cancel"
                onClick={() => setMobileSearchOpen(false)}
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Cart Drawer */}
      {cartOpen && <div className="cart-overlay" onClick={() => setCartOpen(false)}></div>}
      <div className={`cart-drawer ${cartOpen ? "open" : ""}`}>
        <div className="cart-header">
          <h3>Your Cart</h3>
          <button className="close-cart" onClick={() => setCartOpen(false)}>
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>
        <div className="cart-content">
          <p>Your cart is empty</p>
        </div>
      </div>

      {/* ✅ Hamburger Drawer + Overlay (opens from left) */}
{menuOpen && (
  <div
    className="hamburger-overlay"
    onClick={() => setMenuOpen(false)}
  />
)}
<div className={`hamburger-drawer ${menuOpen ? "open" : ""}`} role="dialog" aria-modal="true">

  {/* ✅ Gender Filter (same style as menu links, top of drawer) */}
  <div className="gender-filter-nav">
    <a href="#" onClick={() => console.log("Filter: Women")}>Men</a>
    <span>|</span>
    <a href="#" onClick={() => console.log("Filter: Men")}>Women</a>
  </div>

  <button className="close-menu" onClick={() => setMenuOpen(false)}>
    <FontAwesomeIcon icon={faXmark} />
  </button>

  <nav>
    <a href="/school" onClick={() => setMenuOpen(false)}>School</a>
    <a href="/college" onClick={() => setMenuOpen(false)}>College</a>
    <a href="/medical" onClick={() => setMenuOpen(false)}>Medical</a>
    <a href="/others" onClick={() => setMenuOpen(false)}>Others</a>
    <a href="/about" onClick={() => setMenuOpen(false)}>About Us</a>
  </nav>
</div>

    </>
  );
}
