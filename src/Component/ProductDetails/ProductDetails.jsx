import { Link, useParams } from "react-router-dom";
import UserContext from "../UserContext";
import CartContext from "../CartContext";
import { useContext } from "react";
import "./ProductDetails.css";
export default function ProductDetails() {
  const { product } = useContext(UserContext);
  const { setCart } = useContext(CartContext);
  const { productId } = useParams();
  const productToView = product.find((item) => item.id === Number(productId));

  const handelAddToCart = (id) => {
    if (!productToView) return;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === id);
      if (existing) {
        return prev.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...prev, { ...productToView, quantity: 1 }];
    });
  };

  return (
    <>
      {!productToView ? (
        <h2>
          product with id : {productId} is not found back to store page{" "}
          <Link to={"/store"}>
            <button>store page</button>
          </Link>
        </h2>
      ) : (
        <div className="product-details">
          <div className="product-details__image">
            <img src={productToView.productImg} alt="" />
          </div>

          <div className="product-details__info">
            <h2 className="product-details__name">
              {productToView.productName}
            </h2>
            <p className="product-details__description">
              {productToView.productDiscription}
            </p>
            <p className="product-details__price">
              ${productToView.productPrice}
            </p>
            <button
              onClick={() => handelAddToCart(Number(productId))}
              className="product-details__btn"
            >
              Add to Cart
            </button>
          </div>
        </div>
      )}
    </>
  );
}
