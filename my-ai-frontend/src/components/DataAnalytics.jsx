import React from 'react';
import './DataAnalytics.css';
import { FaCheckCircle } from 'react-icons/fa';
import dataImg1 from '../assets/data1.jpg';
import dataImg2 from '../assets/data2.jpg';


const DataAnalytics = () => {
  return (
    
    <div className="data-analytics-container">
      <div className="data-analytics-inner">

        <div className="data-left fade-in-up delay-1">
          <p className="data-description">
            At Opslify, data isn't just numbers — it's power. Our team extracts intelligent insights from raw information using state-of-the-art tools and AI-driven techniques. 
            We turn your business data into actionable strategies that scale.
          </p>

          <div className="data-points fade-in-up delay-2">
            <div><FaCheckCircle className="icon" /> Real-time business intelligence dashboards</div>
            <div><FaCheckCircle className="icon" /> Automated and secure data pipelines (ETL)</div>
            <div><FaCheckCircle className="icon" /> Predictive analytics powered by machine learning</div>
            <div><FaCheckCircle className="icon" /> Cloud-native warehousing & analytics infrastructure</div>
          </div>

          <div className="data-images fade-in-up delay-3">
            <img src={dataImg1} alt="Data Insights" />
            <img src={dataImg2} alt="Analytics Tool" />
          </div>
        </div>

        <div className="data-right fade-in-up delay-4">
          <h2 className="data-title">Data Analytics Excellence</h2>
        </div>
      </div>
    </div>
  
  );
};

export default DataAnalytics;

