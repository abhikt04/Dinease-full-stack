import React, { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./IndianCuisine.css";
import { assets } from "../../assets/asset";

const IndianCuisine = () => {
  const { addToCart } = useAppContext();
  const navigate = useNavigate();
  const [dishes, setDishes] = useState([]);

  const targetDishes = ["Vegetable Pulao", "Paneer Bhuna Masala", "Vermicelli Upma"];

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/users/menu");
        const filtered = res.data.filter((dish) => targetDishes.includes(dish.name));
        setDishes(filtered);
      } catch (error) {
        console.error("Failed to fetch Indian cuisine dishes", error);
      }
    };
    fetchMenu();
  }, []);

  const cuisines = [
    "North Indian",
    "South Indian",
    "Gujarati",
    "Rajasthani",
    "Bengali",
    "Punjabi",
    "Maharashtrian",
    "Kerala",
    "Tamil",
    "Hyderabadi",
    "Kashmiri",
    "Odia",
    "Goan",
    "Andhra",
  ];

const handleOrderNow = (dish) => {
  console.log("Adding to cart:", dish);
  addToCart(dish);
  navigate("/menu");
};


  return (
    <div className="indian-cuisine">
      <h2 className="section-title">
        Our <span className="highlight">Best Served</span> Indian Dishes
      </h2>
      <p className="subtitle">
        It's Not Just About Serving You Good Food From Menu, We Serve You Experience
      </p>

      <div className="dishes-container">
        {dishes.map((dish) => (
          <div key={dish._id} className="dish-card">
            <div className="dish-image-container">
              <img src={dish.image} alt={dish.name} className="dish-image" />
            </div>
            <h3 className="dish-name">{dish.name}</h3>
            <button className="order-link" onClick={() => handleOrderNow(dish)}>
              Order Now &gt;
            </button>
          </div>
        ))}
      </div>

      <div className="marquee">
        <div className="marquee-wrapper">
          <div className="marquee-content">
            {cuisines.map((cuisine, index) => (
              <div key={index} className="cuisine">
                <img src={assets.star} alt="star" className="star-icon" /> {cuisine}
              </div>
            ))}
          </div>
          <div className="marquee-content">
            {cuisines.map((cuisine, index) => (
              <div key={`dup-${index}`} className="cuisine">
                <img src={assets.star} alt="star" className="star-icon" /> {cuisine}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default IndianCuisine;
