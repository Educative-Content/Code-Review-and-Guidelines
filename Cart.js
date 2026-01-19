// javascript
import React from "react";

export default function Cart({ items, onRemove, onPlaceOrder }) {
  const total = items.reduce((sum, item) => sum + item.price, 0);

  function handlePlaceOrder() {
    if (items.length > 0) onPlaceOrder();
  }

  function handleRemoveClick(e) {
    const index = Number(e.currentTarget.dataset.index);
    onRemove(index);
  }

  function renderItem(item, index) {
    return (
      <li key={index}>
        {item.name} - ${item.price.toFixed(2)}{" "}
        <button className="remove-btn" data-index={index} onClick={handleRemoveClick}>
          Remove
        </button>
      </li>
    );
  }

  return (
    <div className="cart">
      <h2>Your Cart</h2>
      {items.length === 0 ? <p>No items in cart.</p> : null}
      <ul>
        {items.map(renderItem)}
      </ul>
      <p>
        <strong>Total: ${total.toFixed(2)}</strong>
      </p>
      <button
        className="place-btn"
        onClick={handlePlaceOrder}
        disabled={items.length === 0}
      >
        Place Order
      </button>
    </div>
  );
}
