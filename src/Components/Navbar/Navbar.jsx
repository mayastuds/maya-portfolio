
import React, { useState, useEffect } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import './Navbar.css';

const Navbar = () => {
  const [active, setActive] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [sticky, setSticky] = useState(false);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      setActive(id);
      setMenuOpen(false);
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      // Sticky effect on scroll
      setSticky(window.scrollY > 50);

      // Active section tracking
      const sections = ['home', 'about', 'services', 'work', 'contact'];
      const scrollPos = window.scrollY + 200;

      sections.forEach(sec => {
        const el = document.getElementById(sec);
        if (el && el.offsetTop <= scrollPos && (el.offsetTop + el.offsetHeight) > scrollPos) {
          setActive(sec);
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${sticky ? 'navbar-sticky' : ''}`}>
      {/* NEW TEXT LOGO */}
      <div className="nav-logo" onClick={() => scrollToSection('home')}>
        Maya<span>.</span>
      </div>

      <ul className={`nav-menu ${menuOpen ? 'open' : ''}`}>
        <li className={active === 'home' ? 'active' : ''} onClick={() => scrollToSection('home')}>
          Home {active === 'home' ? <motion.div layoutId="underline" className="underline" /> : null}
        </li>
        <li className={active === 'about' ? 'active' : ''} onClick={() => scrollToSection('about')}>
          About {active === 'about' ? <motion.div layoutId="underline" className="underline" /> : null}
        </li>
        <li className={active === 'services' ? 'active' : ''} onClick={() => scrollToSection('services')}>
          Services {active === 'services' ? <motion.div layoutId="underline" className="underline" /> : null}
        </li>
        <li className={active === 'work' ? 'active' : ''} onClick={() => scrollToSection('work')}>
          Projects {active === 'work' ? <motion.div layoutId="underline" className="underline" /> : null}
        </li>
      </ul>

      <div className="nav-connect" onClick={() => scrollToSection('contact')}>
        Connect
      </div>

      <div className={`hamburger ${menuOpen ? 'toggle' : ''}`} onClick={() => setMenuOpen(!menuOpen)}>
        <div className="line1"></div>
        <div className="line2"></div>
        <div className="line3"></div>
      </div>
    </nav>
  )
}

export default Navbar;