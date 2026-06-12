import React, { useState } from "react";
import "./App.css";

function App() {
  const [coupon, setCoupon] = useState("");
  const [message, setMessage] = useState("");
  const [isValid, setIsValid] = useState(false);

  const validateCoupon = async () => {
    if (!coupon.trim()) {
      setMessage("Please enter a coupon code");
      setIsValid(false);
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/validate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ coupon }),
      });

      const data = await response.json();

      setMessage(data.message);
      setIsValid(data.valid);
    } catch (error) {
      setMessage("Unable to connect to server");
      setIsValid(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>🎁 Coupon Code Validator</h1>

        <input
          type="text"
          placeholder="Enter Coupon Code"
          value={coupon}
          onChange={(e) => setCoupon(e.target.value)}
        />

        <button onClick={validateCoupon}>
          Validate Coupon
        </button>

        {message && (
          <p className={isValid ? "success" : "error"}>
            {message}
          </p>
        )}

        <h2>Available Coupons</h2>

        <div className="couponGrid">
          <div className="coupon">SAVE10</div>
          <div className="coupon">SAVE20</div>
          <div className="coupon">SAVE30</div>
          <div className="coupon">WELCOME50</div>
          <div className="coupon">NEWUSER25</div>
          <div className="coupon">FESTIVE40</div>
          <div className="coupon">MEGA60</div>
          <div className="coupon">SHOP15</div>
          <div className="coupon">DEAL35</div>
          <div className="coupon">DISCOUNT45</div>
          <div className="coupon">SUMMER20</div>
          <div className="coupon">WINTER30</div>
          <div className="coupon">FLASH50</div>
          <div className="coupon">LUCKY70</div>
          <div className="coupon">SUPER80</div>
        </div>
      </div>
    </div>
  );
}

export default App;