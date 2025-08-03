import React from 'react';
import './Choose.css';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import whyOpslifyImg from '../assets/why-opslify.jpg'; // Update path if needed

const Choose = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const slideUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
  };

  return (
    <motion.div
      ref={ref}
      variants={slideUp}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className="why-opslify-section"
    >
      <h2 className="why-heading">Why Opslify?</h2>

      <p className="why-description">
        At Opslify, we don’t just build software—we build future-ready systems. With our AI-driven approach,
        industry expertise, and passion for automation, we empower businesses to scale faster, operate smarter,
        and innovate confidently.
      </p>

      <div className="why-content">
        <img src={whyOpslifyImg} alt="Why Opslify" className="why-image" />

        <div className="why-points">
          <ul>
            <li><span>🚀</span><p>AI-powered development</p></li>
            <li><span>🔗</span><p>Easy integration</p></li>
            <li><span>📈</span><p>Enterprise scalability</p></li>
            <li><span>🧠</span><p>Expert team</p></li>
            <li><span>🔍</span><p>Agile & transparent</p></li>
            <li><span>📊</span><p>Continuous optimization</p></li>
          </ul>
        </div>
      </div>
    </motion.div>
  );
};

export default Choose;
