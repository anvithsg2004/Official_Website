import React from 'react';
import './GamificationSection.css';
import gamificationImg from '../assets/GAMIFICATION.png'; // Replace with your actual image
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const GamificationSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const slideFromRight = {
    hidden: { opacity: 0, x: 100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <motion.section
      ref={ref}
      className="gamification-section"
      variants={slideFromRight}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
    >
      <div className="gamification-container">
        <div className="gamification-left">
          <h2 className="gamification-title">Gamification Engine That Drives Results</h2>
          <div className="gamification-image-wrapper">
            <img src={gamificationImg} alt="Gamification Engine" className="gamification-image" />
          </div>
        </div>

        <div className="gamification-right">
          <p className="gamification-description">
            Opslify’s Gamification Engine is a plug-and-play platform that adds motivational systems to your apps, 
            increasing user engagement and retention. Whether it's badges, leaderboards, or smart nudges — we build 
            engines that understand your users and reward their actions intelligently.
          </p>

          <ul className="gamification-points">
            <li>🧩 Easy-to-integrate modular design</li>
            <li>🎖 Achievement-based engagement logic</li>
            <li>📈 Real-time progress & analytics tracking</li>
            <li>⚙️ Custom workflows for different industries</li>
            <li>🤖 AI-enhanced behavioral predictions</li>
          </ul>
        </div>
      </div>
    </motion.section>
  );
};

export default GamificationSection;
