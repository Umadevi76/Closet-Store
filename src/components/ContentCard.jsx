// src/components/ContentCard.jsx
import React from "react";

const ContentCard = ({ item }) => {
    
  return (
    <div className="card">
      <img
        src={item.imagePath}
        alt={item.title}
        style={{ width: "100%", borderRadius: "8px" }}
      />
      <h3>{item.title}</h3>
      <p>{item.creator}</p>
      <p><strong>${item.price}</strong></p>
      {/* <strong>
        {item.priceType === "Paid" ? `$${item.price}` : item.priceType}
      </strong> */}
    </div>
  );
};

export default ContentCard;
