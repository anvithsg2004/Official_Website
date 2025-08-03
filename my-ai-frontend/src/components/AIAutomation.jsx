import React, { useEffect, useRef, useState } from "react";
import "./AIAutomation.css";

const AIAutomation = () => {
  const wrapperRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(wrapperRef.current);
        }
      },
      { threshold: 0.2 }
    );

    if (wrapperRef.current) {
      observer.observe(wrapperRef.current);
    }
  }, []);

  return (
    <div
      ref={wrapperRef}
      className={`ai-automation-wrapper ${visible ? "visible" : ""}`}
    >
      <div className="automation-content">
        <h3 className="automation-subtitle">AI Automation</h3>
        <h1 className="automation-title">Supercharge Operations with AI</h1>
        <p className="automation-description">
          Enhance business workflows using intelligent automation — we help you
          integrate AI agents, automate repetitive tasks, and optimize decision-making
          through powerful models.
        </p>
        <button className="automation-button">AI Automation &gt;</button>
      </div>

  <div className="automation-cards">
  <div className="glow-card card-delay-1">
    <div className="circle pink" />
    <h4 className="ai-card-title">Automation with AI</h4>
  </div>

  {/* Connector between Card 1 & Card 2 */}
  <div className="glow-connector-horizontal" />

  <div
    className="glow-card card-delay-2"
    style={{ transform: "translateY(-20px)" }}
  >
    <div className="circle white" />
    <h4 className="ai-card-title">Workflow Engine</h4>
  </div>

  {/* Connector between Card 2 & Card 3 */}
  <div className="glow-connector-horizontal" />

  <div className="glow-card card-delay-3">
    <div className="circle pink" />
    <h4 className="ai-card-title">Chatbot</h4>
  </div>
</div>

    </div>
    
  );
};

export default AIAutomation;

