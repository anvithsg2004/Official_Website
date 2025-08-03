import React from 'react';
import { motion } from 'framer-motion';
import './LampHeading.css';

const LampHeading = ({ text }) => {
  return (
    <div className="lamp-wrapper">
      <div className="lamp-glow"></div>

      <motion.h1
        initial={{ opacity: 0.4, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
        className="lamp-heading"
      >
        {text}
      </motion.h1>
    </div>
  );
};

export default LampHeading;
