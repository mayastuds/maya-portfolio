
import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import './Services.css';
import theme_pattern from "../../assets/theme_pattern.svg";
import Services_Data from '../../assets/services_data';


const Services = () => {
    // Animation Variants
    const containerVars = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const cardVars = {
        hidden: { y: 50, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
    };

    return (
        <motion.div 
            id='services' 
            className='services'
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVars}
        >
            <div className='services-title'>
                <h1>My Services</h1>
                <img src={theme_pattern} alt="pattern" />
            </div>

            <div className='services-container'>
                {Services_Data.map((service, index) => (
                    <motion.div 
                        key={index} 
                        className='services-format'
                        variants={cardVars}
                        whileHover={{ 
                            scale: 1.05,
                            borderColor: "#B415FF",
                            background: "rgba(255, 255, 255, 0.05)"
                        }}
                    >
                        <h3>{service.s_no}</h3>
                        <h2>{service.s_name}</h2>
                        <p>{service.s_desc}</p>
                    
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};

export default Services;