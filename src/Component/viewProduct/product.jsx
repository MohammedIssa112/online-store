import { Link } from "react-router-dom";
import "./style.css";

function ProductCard({
  imgSrc,
  productName,
  productDiscription,
  productPrice,
  addItem,
  product,
  inStore = false,
  productId,
  isAdmin = false,
  handelDelete,
}) {
  const textIsLong = productDiscription.length > 20;
  const productDescriptionShort = textIsLong
    ? productDiscription.slice(0, 20).trimEnd() + "..."
    : productDiscription;
  return (
    <div className="product-card">
      <Link to={`/store/${productId}`}>
        <div className="product-image">
          <img src={imgSrc} alt="Product" />
        </div>
      </Link>

      <div className="product-store-details">
        <h3>{productName}</h3>

        <p
          className={
            inStore ? "product-store-discription" : "product-discription"
          }
        >
          <>
            {productDescriptionShort}{" "}
            {textIsLong && <Link to={`/store/${productId}`}>view more</Link>}
          </>
        </p>

        <div className="product-footer">
          <span className="product-price">${productPrice}</span>
          {isAdmin ? (
            <button
              className="deleteProduct"
              onClick={() => {
                handelDelete(productId);
              }}
            >
              delete
            </button>
          ) : (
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
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
