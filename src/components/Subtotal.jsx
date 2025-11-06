import React from "react";
import "./Subtotal.css";
import Button from "./Button";

// Helper function to format currency
const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
};

const Subtotal = ({ items = [] }) => {
  // คำนวณราคารวม
  const subtotal = items.reduce((total, item) => total + (item.price || 0), 0);
  
  // คำนวณจำนวนสินค้า
  const itemCount = items.length;

  return (
    <div className="subtotal">
      <p className="subtotal__text">
        Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"}):{" "}
        <strong>{formatCurrency(subtotal)}</strong>
      </p>
      <small className="subtotal__gift">
        <input type="checkbox" /> This order contains a gift
      </small>
      <Button className="subtotal__button">Proceed to Checkout</Button>
    </div>
  );
};

export default Subtotal;
