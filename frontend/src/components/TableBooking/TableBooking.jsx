import React, { useState } from "react";
import "./TableBooking.css"; // Make sure to import the CSS file
import { toast } from 'react-toastify'; // Import toast and ToastContainer
import "react-toastify/dist/ReactToastify.css"; // Import the toast CSS

const TableBooking = () => {
    const [tableNumber, setTableNumber] = useState('');
    const [bookingDateTime, setBookingDateTime] = useState('');
    const [guests, setGuests] = useState('');
    const [occasion, setOccasion] = useState('Birthday');
    const [hasOrderedFood, setHasOrderedFood] = useState(false);

    const [error, setError] = useState('');

const handleSubmit = async (e) => {
  e.preventDefault();
  if (tableNumber && bookingDateTime && guests) {
    try {
      const response = await fetch('http://localhost:4000/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          tableNumber,
          bookingDateTime,
          members: guests,
          occasion,
          hasOrderedFood
        })
      });

      const data = await response.json();

      if (response.ok) {
        if (data.url) {
          // If Stripe payment URL is returned, redirect user
          window.location.href = data.url;
        } else {
          toast.success('Booking created successfully!');
          // Reset form
          setTableNumber('');
          setBookingDateTime('');
          setGuests('');
          setOccasion('Birthday');
          setHasOrderedFood(false);
        }
      } else {
        toast.error(data.message || 'Failed to create booking');
      }
    } catch (error) {
      toast.error('Error submitting booking: ' + error.message);
    }
  } else {
    toast.warn('Please fill in all fields');
  }
};

    
    const getMinDateTime = () => {
        const date = new Date();
        date.setHours(date.getHours() + 3); // Minimum 3 hours from now
        return date.toISOString().slice(0, 16);
    };
    
    const getMaxDateTime = () => {
        const date = new Date();
        date.setDate(date.getDate() + 7); // Maximum 7 days from now
        return date.toISOString().slice(0, 16);
    };
    


    return (
        <div className="booking-form-container">
            <h2>Create a Table Booking</h2>
            {error && <p className="error-message">{error}</p>}
            <form className="booking-form" onSubmit={handleSubmit}>
                {/* Table Number */}
                <div className="form-group">
                    <label>Table Number</label>
                    <input
                        type="number"
                        value={tableNumber}
                        onChange={(e) => setTableNumber(e.target.value)}
                        required
                        className="form-control"
                        placeholder="Enter Table Number"
                    />
                </div>

                {/* Booking Date & Time */}
                <div className="form-group">
                    <label>Booking Date & Time</label>
                    <input
                    type="datetime-local"
                    value={bookingDateTime}
                    onChange={(e) => setBookingDateTime(e.target.value)}
                    required
                    min={getMinDateTime()}
                    max={getMaxDateTime()}
                    className="form-control"
                />
            
                
                
                </div>

                {/* Number of Guests */}
                <div className="form-group">
                    <label>Number of Guests</label>
                    <input
                    type="number"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    min="1"
                    max="20"
                    required
                    className="form-control"
                    placeholder="1-20"
                />
                
                
                </div>

                {/* Occasion */}
                <div className="form-group">
                    <label>Occasion</label>
                    <select
                        value={occasion}
                        onChange={(e) => setOccasion(e.target.value)}
                        className="form-control"
                    >
                        <option>Birthday</option>
                        <option>Engagement</option>
                        <option>Anniversary</option>
                        <option>Wedding</option>
                        <option>Not Any Occasion </option>
                    </select>
                </div>

                {/* Has Ordered Food Toggle */}
<div className="form-group toggle-group">
<label>Ordered Food?</label>
<label className="switch">
    <input
        type="checkbox"
        checked={hasOrderedFood}
        onChange={(e) => setHasOrderedFood(e.target.checked)}
    />
    <span className="slider round"></span>
</label>
</div>


                {/* Submit Button */}
                <button type="submit" className="submit-btn">
                    Make Your Reservation
                </button>
            </form>
        </div>
    );
};

export default TableBooking;
