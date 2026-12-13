import React from "react";
import "./style.css";

function ProductCard({
  imgSrc,
  productName,
  productDiscription,
  productPrice,
  addItem,
  product,
}) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={imgSrc} alt="Product" />
      </div>

      <div className="product-store-details">
        <h3>{productName}</h3>

        <p className="product-discription">{productDiscription}</p>

        <div className="product-footer">
          <span className="product-price">${productPrice}</span>

          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              addItem(product);
            }}
            className="add-to-cart"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
