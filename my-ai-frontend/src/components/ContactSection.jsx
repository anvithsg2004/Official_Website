import React, { useState } from 'react';
import './ContactSection.css';
import { motion } from 'framer-motion';

const ContactSection = () => {
  // State to hold the form data
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  // State to manage submission status (e.g., 'submitting', 'success', 'error')
  const [status, setStatus] = useState('');
  const [responseMessage, setResponseMessage] = useState('');

  // Handle input changes and update state
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission
    setStatus('submitting');
    setResponseMessage('');

    try {
      const response = await fetch('http://localhost:8080/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        // If response is successful
        setStatus('success');
        setResponseMessage('Thank you! Your message has been sent.');
        // Clear the form
        setFormData({
          name: '',
          email: '',
          message: '',
        });
      } else {
        // If there's a server-side error (e.g., validation)
        const errorText = await response.text();
        setStatus('error');
        setResponseMessage(errorText || 'An unexpected error occurred. Please try again.');
      }
    } catch (error) {
      // If there's a network error or the server is down
      console.error('Submission error:', error);
      setStatus('error');
      setResponseMessage('Failed to connect to the server. Please check your connection and try again.');
    }
  };

  return (
    <div className="contact-section">
      <h2 className="contact-heading">Get In Touch</h2>

      <div className="contact-content">
        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="info-block">
            <span>📧</span>
            <div>
              <strong>Email</strong>
              <p>connect@opslify.xyz</p>
            </div>
          </div>
          <div className="info-block">
            <span>📱</span>
            <div>
              <strong>Phone</strong>
              <p>+91 7019848758</p>
            </div>
          </div>
          <div className="info-block">
            <span>📍</span>
            <div>
              <strong>Address</strong>
              <p>Outer Ring Rd, Old Madiwala, Kuvempu Nagar, BTM 2nd Stage, BTM Layout, Bengaluru, Karnataka 560068</p>
            </div>
          </div>
        </motion.div>

        <motion.form
          className="contact-form"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
        >
          <label>
            Full Name
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </label>
          <label>
            Email Address
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </label>
          <label>
            Your Message
            <textarea
              name="message"
              rows="5"
              placeholder="Write your message..."
              value={formData.message}
              onChange={handleInputChange}
              required
            ></textarea>
          </label>

          {/* Display submission status messages */}
          {responseMessage && (
            <div className={`response-message ${status}`}>
              {responseMessage}
            </div>
          )}

          <button type="submit" disabled={status === 'submitting'}>
            {status === 'submitting' ? 'Sending...' : 'Send Message'}
          </button>
        </motion.form>
      </div>
    </div>
  );
};

export default ContactSection;
