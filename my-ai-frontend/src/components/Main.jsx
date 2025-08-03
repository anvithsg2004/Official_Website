import React from 'react';
import opslify from '../assets/opslify.mp4';
import "./Main.css";
const Main = () => {
  return (
    <div className='main'>
        <div className="overlay"></div>
      <video src={opslify} autoPlay loop muted />

      <div className="content">
        <h1> AI-Powered Solutions <br />
            For The Future</h1>
        <p>We help businesses build intelligent, scalable, and modern applications using AI & automation.</p>
        </div>
    </div>
  );
};

export default Main;

