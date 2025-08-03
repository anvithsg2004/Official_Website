import React, { useEffect, useRef, useState } from "react";
import "./ServicesSection.css";

const services = [
  {
    title: "AI Web App Development",
    description: "We create cutting-edge web applications powered by AI that are scalable, secure, and tailored to your business needs.",
    link: "#ai-web-app"
  },
  {
    title: "AI Mobile Development",
    description: "Harness the power of artificial intelligence in mobile applications. We build smart mobile apps that adapt and learn.",
    link: "#ai-mobile"
  },
  {
    title: "AI Software Development",
    description: "From planning to deployment, our AI-driven software solutions streamline processes and unlock intelligent automation.",
    link: "#ai-software"
  },
  {
    title: "AI Design",
    description: "We use AI to generate responsive and dynamic UI/UX designs that increase user engagement.",
    link: "#ai-design"
  },
  {
    title: "AI Custom CRM",
    description: "Boost your sales and customer relationships using AI-powered CRM systems that track and analyze behavior.",
    link: "#ai-crm"
  },
  {
    title: "AI Payment Software",
    description: "We build secure and intelligent payment systems powered by AI that ensure fraud detection and seamless transactions.",
    link: "#ai-payment"
  },
  {
    title: "AI Cloud Services",
    description: "Take advantage of AI in cloud infrastructure — from automated scaling to predictive maintenance.",
    link: "#ai-cloud"
  },
];

export default function ServicesSection() {
  const carouselRef = useRef(null);
  const [isRotating, setIsRotating] = useState(true);
  const angleRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      if (isRotating && carouselRef.current) {
        angleRef.current += 0.2;
        carouselRef.current.style.transform = `rotateY(${angleRef.current}deg)`;
      }
    }, 30);
    return () => clearInterval(interval);
  }, [isRotating]);

  const handleCardClick = () => {
    setIsRotating(false);
  };

  return (
    <div className="services-section" id="services">
      <h2 className="carousel-title">Our AI Services</h2>
      <div className="carousel-container">
        <div className="carousel" ref={carouselRef}>
          {services.map((service, index) => (
            <div
              className="carousel-card"
              key={index}
              onClick={handleCardClick}
            >
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href={service.link} className="service-btn" target="_blank" rel="noopener noreferrer">
                {service.title}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

