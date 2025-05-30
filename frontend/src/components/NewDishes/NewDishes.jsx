import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";  
import "./NewDishes.css";
import { assets } from "../../assets/asset"; // Importing assets for rating icon
import { useAppContext } from "../../context/AppContext";

const NewDishes = () => {
  const navigate = useNavigate();  
  const [newDishes, setNewDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

   const { addToCart } = useAppContext();

   const handleOrderNow = (dish) => {
  console.log("Adding to cart:", dish);
  addToCart(dish);
  navigate("/menu");
};


  useEffect(() => {
    const fetchNewDishes = async () => {
      try {
        const response = await fetch("http://localhost:4000/api/users/menu/new");
        if (!response.ok) {
          throw new Error("Failed to fetch new dishes");
        }
        const data = await response.json();
        setNewDishes(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNewDishes();
  }, []);

  if (loading) return <p>Loading new dishes...</p>;
  if (error) return <p>Error loading new dishes: {error}</p>;

  return (
    <div className="new-dishes-wrapper">
      {/* Our Regular Menu Section */}
      <div className="regular-menu-container">
        <div className="regular-menu-content">
          <h2 className="regular-menu-title">
            Our <span className="highlight">Regular</span> Menu
          </h2>
          <p className="regular-menu-description">
            There Are Our Regular Menus.<br />
            You Can Order Anything You Like.
          </p>
        </div>
        <button className="see-all-button" onClick={() => navigate("/menu")}>
          See All
        </button>
      </div>

      {/* New Dishes Grid */}
      <div className="new-dishes-container">
        {newDishes.length === 0 ? (
          <p>No new dishes found.</p>
        ) : (
          newDishes.map((dish) => (
            <div key={dish._id} className="new-dish-card">
              <div className="new-dish-container">
                <div className="new-dish-img-wrapper">
                  <img src={dish.image} alt={dish.name} className="new-dish-img" />
                </div>
                <div className="new-dish-content">
                  {/* Left Side - Name, Category, Rating */}
                  <div className="new-dish-info">
                    <h3 className="new-dish-title">
                      <span className="new-dish-category">{dish.category}</span> <br /> {dish.name}
                    </h3>
                    <div className="new-dish-rating">
                      {[...Array(5)].map((_, i) => (
                        <img key={i} src={assets.rating} alt="rating" className="new-dish-stars" />
                      ))}
                      <span>({dish.rating || 0})</span>
                    </div>
                  </div>

                  {/* Right Side - Price & Buy Now Button */}
                  <div className="new-dish-action">
                    <p className="new-dish-price">₹{dish.price}</p>
                    <button className="new-dish-buy" onClick={() => handleOrderNow(dish)}>
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NewDishes;
