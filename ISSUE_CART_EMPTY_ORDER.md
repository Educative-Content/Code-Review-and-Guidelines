# Bug Report: Cart allows empty order

## 🐞 Description:
The `Place Order` button is active even when the cart has no items. Clicking it redirects to the confirmation screen with no order placed.

## 📍Steps to Reproduce:
1. Go to the Menu screen
2. Don't add any items to the cart
3. Click the "Place Order" button
4. You’re shown the confirmation screen with an empty order

## 🧪 Expected Behavior:
- The "Place Order" button should be disabled or non-functional if the cart is empty.

## ✅ Suggested Fix:
Add a condition in the `Cart.js` file to prevent placing orders when the cart is empty.
