import React from 'react';
import './ClientReviews.css';
import { motion } from 'framer-motion';

const clients = [
  {
    initials: 'RA',
    name: 'Ravi Agarwal',
    title: 'IT Head, Bharat Enterprises',
    feedback:
      "Opslify helped us modernize our business operations. Their cloud solutions made our systems faster, more secure, and easier to manage.",
  },
  {
    initials: 'PN',
    name: 'Priya Nair',
    title: 'Operations Manager, QuickKart',
    feedback:
      "Their AI tools boosted our customer support quality. We now handle more queries in less time, and our customers are happier than ever.",
  },
  {
    initials: 'AV',
    name: 'Ankit Verma',
    title: 'Co-Founder, DigiCraft',
    feedback:
      "We launched our product faster than expected thanks to the Opslify team. Their support and technical skills are truly impressive.",
  },
];

const ClientReviews = () => {
  return (
    <div className="reviews-section">
      <h2 className="reviews-heading">What Our Clients Say</h2>
      <div className="reviews-grid">
        {clients.map((client, index) => (
          <motion.div
            key={index}
            className="review-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <div className="review-initials">{client.initials}</div>
            <p className="review-text">"{client.feedback}"</p>
            <div className="review-name">{client.name}</div>
            <div className="review-title">{client.title}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ClientReviews;
