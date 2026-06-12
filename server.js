const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const coupons = {
  SAVE10: "🎉 10% Discount Applied",
  SAVE20: "🎉 20% Discount Applied",
  SAVE30: "🎉 30% Discount Applied",
  WELCOME50: "🎉 50% Discount Applied",
  NEWUSER25: "🎉 25% Discount Applied",
  FESTIVE40: "🎉 40% Discount Applied",
  MEGA60: "🎉 60% Discount Applied",
  SHOP15: "🎉 15% Discount Applied",
  DEAL35: "🎉 35% Discount Applied",
  DISCOUNT45: "🎉 45% Discount Applied",
  SUMMER20: "🎉 20% Discount Applied",
  WINTER30: "🎉 30% Discount Applied",
  FLASH50: "🎉 50% Discount Applied",
  LUCKY70: "🎉 70% Discount Applied",
  SUPER80: "🎉 80% Discount Applied",
};

app.post("/validate", (req, res) => {
  const coupon = req.body.coupon?.trim().toUpperCase();

  if (coupons[coupon]) {
    return res.json({
      valid: true,
      message: coupons[coupon],
    });
  }

  return res.json({
    valid: false,
    message: "❌ Invalid Coupon Code",
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});