import React from "react";
import FoodItem from "./FoodItem";

const foodData = [
  { id: 1, name: "Cheese Burger", description: "Juicy beef burger with cheese", price: 5.99 },
  { id: 2, name: "Margherita Pizza", description: "Classic pizza with tomatoes & cheese", price: 8.5 },
  { id: 3, name: "Chicken Biryani", description: "Spicy and flavorful rice with chicken", price: 7.75 }
];

export default function Menu({ onAddToCart }) {
  return (
    <div className="menu">
      <h2>Menu</h2>
      {foodData.map((item) => (
        <FoodItem key={item.id} item={item} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
}
