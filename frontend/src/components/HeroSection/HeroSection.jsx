import React from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import "./HeroSection.css";
import { assets } from "../../assets/asset";
import FeatureSection from "../FeatureSection/FeatureSection";

const HeroSection = () => {
  const navigate = useNavigate(); // Hook for navigation

  return (
    <>
      <div className="hero-container">
        {/* Hero Content */}
        <div className="hero-content">
          <div className="hero-left">
            <h1>
              <span className="highlight">Quick</span> and{" "}
              <span className="highlight">Tasty</span>
              <br /> Food Served <br /> with a <br />
              <span className="highlight">Dash of Speed</span>
            </h1>
            <div className="hero-buttons">
              <button className="primary-btn" onClick={() => navigate("/booking")}>
                Book a Table
              </button>
              <button className="secondary-btn" onClick={() => navigate("/menu")}>
                Order Now
              </button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="hero-right">
            <img src={assets.hero} alt="Food" className="hero-image" />
          </div>
        </div>
      </div>

      {/* Feature Section */}
      <FeatureSection />
    </>
  );
};

export default HeroSection;
