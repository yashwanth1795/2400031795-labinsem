import React, { useState } from "react";
import "./App.css";

function App() {
  const products = [
    { name: "Notebook", price: 50, category: "Stationery" },
    { name: "Pen", price: 10, category: "Stationery" },
    { name: "Bag", price: 500, category: "Bags" },
    { name: "Laptop", price: 60000, category: "Electronics" },
    { name: "Headphones", price: 2000, category: "Electronics" },
  ];

  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="container">
      <h1>🛍 Product List with Category Filter</h1>

      <div className="buttons">
        {["All", "Stationery", "Bags", "Electronics"].map((category) => (
          <button
            key={category}
            className={selectedCategory === category ? "active" : ""}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="product-list">
        {filteredProducts.map((product, index) => (
          <div key={index} className="product-card">
            <h3>{product.name}</h3>
            <p>Price: ₹{product.price}</p>
            <p>Category: {product.category}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
