import React from "react";
import "./FeatureSection.css";
import { assets } from "../../assets/asset";

const features = [
  { img: assets.Fresh, title: "Fresh Food", text: "Served fresh with high-quality ingredients." },
  { img: assets.Time, title: "Live Tracking", text: "Track your order from the kitchen to your doorstep." },
  { img: assets.Serve, title: "Saves Time", text: "Order quickly and save your valuable time." }
];

const FeatureSection = () => {
  return (
    <div className="feature-container">
      {features.map((feature, index) => (
        <div key={index} className="feature-card">
          <img src={feature.img} alt={feature.title} className="feature-icon" />
          <div>
            <h3 className="feature-title">{feature.title}</h3>
            <p className="feature-text">{feature.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FeatureSection;
