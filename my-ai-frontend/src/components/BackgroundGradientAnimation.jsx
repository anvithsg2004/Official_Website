import React from "react";
import "./BackgroundGradientAnimation.css";

const BackgroundGradientAnimation = ({ children }) => {
  return (
    <div className="background-gradient-container">
      <div className="gradient-blobs">
        <div className="blob blob1"></div>
        <div className="blob blob2"></div>
        <div className="blob blob3"></div>
      </div>
      <div className="gradient-children-wrapper">
        {children}
      </div>
    </div>
  );
};

export default BackgroundGradientAnimation;
