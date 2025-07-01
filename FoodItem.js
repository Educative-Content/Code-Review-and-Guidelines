import React from "react";

export default function FoodItem({ item, onAddToCart }) {
  return (
    <div className="food-item">
      <h3>{item.name}</h3>
      <p>{item.description}</p>
      <p><strong>${item.price.toFixed(2)}</strong></p>
      <button onClick={() => onAddToCart(item)}>Add to Cart</button>
    </div>
  );
}
