import React, { useState, useEffect } from 'react';
import './Contact.css';
import theme_pattern from "../../assets/theme_pattern.svg";
import mail_icon from "../../assets/mail_icon.svg";
import location_icon from "../../assets/location_icon.svg";
import call_icon from "../../assets/call_icon.svg";

const Contact = () => {
  // Form state
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: ''
  });

  useEffect(() => {
    console.log("Contact component mounted");
    document.querySelector('input[name="name"]')?.focus();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${form.name}, your message has been sent!`);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className='contact'>
      {/* Section Title */}
      <div className='contact-title'>
        <h1>Get in Touch</h1>
        <img src={theme_pattern} alt="Theme Pattern" />
      </div>

      {/* Main Section */}
      <div className='contact-section'>

        {/* Left Info */}
        <div className="contact-left">
          <h1>Let's Talk</h1>
          <p>I am available for freelance work. You can contact me any time.</p>
          <div className="contact-details">
            <div className="contact-detail">
              <img src={mail_icon} alt="Mail Icon" />
              <p>mayastuds@gmail.com</p>
            </div>
            <div className="contact-detail">
              <img src={call_icon} alt="Call Icon" />
              <p>0772315447</p>
            </div>
            <div className="contact-detail">
              <img src={location_icon} alt="Location Icon" />
              <p>Constantine, Constantine, Algeria</p>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="contact-right">
          <form onSubmit={handleSubmit}>
            <input 
              type="text" 
              name="name" 
              placeholder="Your Name" 
              value={form.name} 
              onChange={handleChange} 
              required
            />
            <input 
              type="email" 
              name="email" 
              placeholder="Your Email" 
              value={form.email} 
              onChange={handleChange} 
              required
            />
            <textarea 
              name="message" 
              placeholder="Your Message" 
              value={form.message} 
              onChange={handleChange} 
              required
            />
            <button type="submit" aria-label="Send your message">Send Message</button>
          </form>
        </div>

      </div>
    </div>
  );
}

export default Contact;
