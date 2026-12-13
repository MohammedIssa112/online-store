import React from "react";
import "./style.css";
import { removeFromCart } from "../../utils/cart/cart";
function CartComponent({
  imgSrc,
  productName,
  productPrice,
  productQuantity,
  itemPrice,
  increesQuantity,
  decreesQuantity,
  productId,
  removeItemFromCart,
}) {
  return (
    <div className="cart-item">
      <img src={imgSrc} alt="" />

      <div className="item-info">
        <h3>{productName}</h3>
        <p>${productPrice}</p>
      </div>

      <div className="quantity">
        <button
          onClick={() => {
            if (productQuantity <= 1) return removeItemFromCart();
            decreesQuantity();
          }}
        >
          -
        </button>
        <span>{productQuantity}</span>
        <button onClick={increesQuantity}>+</button>
      </div>

      <span className="item-price">${itemPrice}</span>

      <button
        onClick={() => {
          removeItemFromCart();
        }}
        className="remove-btn"
      >
        ×
      </button>
    </div>
  );
}

export default CartComponent;
