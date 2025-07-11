import React, { useState } from "react";
import Menu from "./Menu";
import Cart from "./Cart";
import Contact from "./Contact";

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [screen, setScreen] = useState("home");

  const handleAddToCart = (item) => setCartItems([...cartItems, item]);
  const handleRemoveFromCart = (index) => {
    const updated = [...cartItems];
    updated.splice(index, 1);
    setCartItems(updated);
  };

  const placeOrder = () => {
    if (cartItems.length === 0) return; // Prevent empty orders
    setScreen("confirmation");
    setCartItems([]);
  };

  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">🍽️ Foodies</div>
        <ul className="nav-links">
          <li onClick={() => setScreen("home")}>Home</li>
          <li onClick={() => setScreen("menu")}>Menu</li>
          <li onClick={() => setScreen("contact")}>Contact</li>
        </ul>
      </nav>

      {screen === "home" && (
        <div className="home-screen">
          <h1>Welcome to Foodies 🍽️</h1>
          <p>Your favorite food, delivered fresh.</p>
          <button onClick={() => setScreen("menu")}>Start Ordering</button>
        </div>
      )}

      {screen === "menu" && (
        <div className="main-screen">
          <h1>🍔 Food Order App</h1>
          <div className="main">
            <Menu onAddToCart={handleAddToCart} />
            <Cart
              items={cartItems}
              onRemove={handleRemoveFromCart}
              onPlaceOrder={placeOrder}
            />
          </div>
        </div>
      )}

      {screen === "confirmation" && (
        <div className="confirmation-screen">
          <h1>🎉 Order Confirmed!</h1>
          <p>Your delicious food is on the way. Thank you!</p>
          <button onClick={() => setScreen("menu")}>Order More</button>
        </div>
      )}

      {screen === "contact" && <Contact />}
    </div>
  );
}
