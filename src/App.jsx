import React, { useEffect } from 'react';
import Navbar from './Components/Navbar/Navbar';
import Hero from './Components/Hero/Hero'; 
import { About } from './Components/About/About';
import Services from './Components/Services/Services';
import MyWork from './Components/MyWork/MyWork';
import Contact from './Components/Contact/Contact';
import Footer  from './Components/Footer/Footer';

const App = () => {
  useEffect(() => {
    // Always scroll to top on page load
    window.scrollTo(0, 0);
    // Optional: remove any hash in URL to prevent jumping
    if (window.location.hash) {
      history.replaceState(null, '', ' ');
    }
  }, []);

  return (
    <div className="app-container">
      <Navbar />

      <div id="home">
        <Hero />
      </div>

      <div id="about">
        <About />
      </div>

      <div id="services">
        <Services />
      </div>

      <div id="projects">
        <MyWork />
      </div>

      <div id="contact">
        <Contact />
      </div>

      <Footer />
    </div>
  )
}

export default App;
