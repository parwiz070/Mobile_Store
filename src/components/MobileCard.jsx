import React, { useState, useEffect } from "react";

function MobileCard({ mobile, onSelect }) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const btn = document.getElementById(`add-btn-${mobile.id}`);
    const promo = document.getElementById("promo-msg");
    if (btn && promo) {
      const handleHover = () => {
        promo.innerText = `Special offer: Buy ${mobile.name} now!`;
      };
      btn.addEventListener("mouseover", handleHover);
      btn.addEventListener("mouseout", () => (promo.innerText = ""));
      return () => {
        btn.removeEventListener("mouseover", handleHover);
        btn.removeEventListener("mouseout", () => (promo.innerText = ""));
      };
    }
  }, [mobile.id]);

  return (
    <div className="mobile-card">
      <img src={mobile.image} alt={mobile.name} />
      <h3>{mobile.name}</h3>
      <p>Price: ${mobile.price}</p>
      <label>
        Quantity:{" "}
        <input
          type="number"
          value={quantity}
          min={1}
          onChange={(e) => setQuantity(parseInt(e.target.value))}
        />
      </label>
      <button id={`add-btn-${mobile.id}`} onClick={() => onSelect(mobile, quantity)}>
        Add to Cart
      </button>
    </div>
  );
}

export default MobileCard;
