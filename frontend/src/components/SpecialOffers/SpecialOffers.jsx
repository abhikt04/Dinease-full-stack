import React from "react";
import "./SpecialOffers.css";
import { assets } from "../../assets/asset";

const SpecialOffers = () => {
  return (
    <div className="offers">
      <div className="offers1">
        <img src={assets.Offer1} alt="" className="offer1" />
      </div>
      <div className="offer23">
        <img src={assets.Offer2} alt="" className="offer2" />
        <img src={assets.Offer3} alt="" className="offer3" />
      </div>
    </div>
  );
};

export default SpecialOffers;
