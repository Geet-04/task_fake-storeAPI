import React from 'react';
import Navbar from "@/components/Navbar";
import { useCart } from "@/context/CartContext";

export default function Cart() {
  const { cart, removeFromCart } = useCart();

  return (
    <>
      <Navbar />
      <main className="cartPage">
        <h1>Your Cart</h1>
        {cart.length === 0 ? (
          <p>No items in cart 🛒</p>
        ) : (
          <div className="cartContainer">
            {cart.map((item) => (
              <div key={item.id} className="cartItem">
                <img src={item.image} alt={item.title} />
                <div className="cartInfo">
                  <h3>{item.title}</h3>
                  <p>${item.price}</p>
                  <button onClick={() => removeFromCart(item.id)}>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </>
  );
}