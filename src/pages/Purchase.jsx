import React, { useState, useEffect } from "react";
import MobileCard from "../components/MobileCard";
import mobile1 from "../assets/mobile1.jpg";
import mobile2 from "../assets/mobile2.jpg";
import mobile3 from "../assets/mobile3.jpg";

// Preload all existing images in assets
const images = {
  "mobile1.jpg": mobile1,
  "mobile2.jpg": mobile2,
  "mobile3.jpg": mobile3,
};

function Purchase() {
  const [mobiles, setMobiles] = useState([
    { id: 1, name: "iPhone 15", price: 1200, image: mobile1 },
    { id: 2, name: "Samsung Galaxy S24", price: 1000, image: mobile2 },
    { id: 3, name: "Google Pixel 8", price: 900, image: mobile3 },
  ]);

  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  // Add mobile to cart
  const handleSelect = (mobile, quantity) => {
    const selected = { ...mobile, quantity };
    setCart((prev) => [...prev, selected]);
  };

  // Add new mobile via form
  const addNewMobile = (e) => {
    e.preventDefault();
    const name = document.getElementById("new-name").value;
    const price = parseFloat(document.getElementById("new-price").value);
    const imageName = document.getElementById("new-image").value;

    let image;
    try {
      // If image already imported, use it
      if (images[imageName]) {
        image = images[imageName];
      } else {
        // Dynamically import new image
        image = require(`../assets/${imageName}`);
        images[imageName] = image; // cache it
      }
    } catch (err) {
      alert("Image not found in assets folder!");
      return;
    }

    const newMobile = { id: mobiles.length + 1, name, price, image };
    setMobiles((prev) => [...prev, newMobile]);
    e.target.reset();
    alert(`New mobile ${name} added successfully!`);
  };

  // Update total whenever cart changes
  useEffect(() => {
    const sum = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    setTotal(sum);
  }, [cart]);

  // DOM manipulation: clear cart
  useEffect(() => {
    const clearBtn = document.getElementById("clear-cart-btn");
    const promo = document.getElementById("promo-msg");
    if (clearBtn) {
      const clearCart = () => {
        setCart([]);
        promo.innerText = "Cart cleared!";
      };
      clearBtn.addEventListener("click", clearCart);
      return () => clearBtn.removeEventListener("click", clearCart);
    }
  }, []);

  return (
    <div>
      <h1>Purchase Mobiles</h1>

      {/* Add New Mobile Form */}
      <h2>Add New Mobile (Admin)</h2>
      <form onSubmit={addNewMobile}>
        <input type="text" id="new-name" placeholder="Name" required /> <br></br>
        <input type="number" id="new-price" placeholder="Price" required />
        <input
          type="text"
          id="new-image"
          placeholder="Image filename (e.g., mobile4.jpg)"
          required
        />
        <button type="submit">Add Mobile</button>
      </form>

      {/* Mobile List */}
      <h2>Available Mobiles</h2>
      <div className="mobile-list">
        {mobiles.map((mobile) => (
          <MobileCard key={mobile.id} mobile={mobile} onSelect={handleSelect} />
        ))}
      </div>

      {/* Promo message */}
      <div id="promo-msg" style={{ color: "green", marginTop: "1rem" }}></div>

      {/* Cart Summary */}
      <div className="cart-summary">
        <h2>Cart Summary</h2>
        {cart.length === 0 ? (
          <p>No mobiles selected</p>
        ) : (
          <ul>
            {cart.map((item, index) => (
              <li key={index}>
                {item.name} x {item.quantity} = ${item.price * item.quantity}
              </li>
            ))}
          </ul>
        )}
        <h3>Total: ${total}</h3>
        <button id="clear-cart-btn">Clear Cart</button>
      </div>
    </div>
  );
}

export default Purchase;
