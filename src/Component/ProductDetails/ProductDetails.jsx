import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { getDoc, doc } from "firebase/firestore";
import { db } from "../../firebase";
import { useAuth } from "../AuthContext";
import { addToCart } from "../../utils/cart/cart";
import "./ProductDetails.css";
export default function ProductDetails() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();
  console.log(user.uid, productId);
  useEffect(() => {
    async function getProduct() {
      setLoading(true);
      setProduct(null);
      try {
        const snap = await getDoc(doc(db, "products", productId));
        if (snap.exists()) {
          setProduct({ ...snap.data(), productId: snap.id });
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    getProduct();
  }, [productId]);
  async function handelAddToCart(product) {
    if (!user) {
      return navigate("/login");
    }
    try {
      await addToCart(user.uid, product);
    } catch (error) {
      console.log(error.message);
    }
  }
  if (loading) return <p>Loading...</p>;
  if (!product) return <Link to="/store">المنتج مش موجود، ارجع للمتجر</Link>;
  return (
    <>
      {!product ? (
        <h2>
          product with id : {productId} is not found back to store page{" "}
          <Link to={"/store"}>
            <button>store page</button>
          </Link>
        </h2>
      ) : (
        <div className="product-details">
          <div className="product-details__image">
            <img src={product.productImg} alt="" />
          </div>

          <div className="product-details__info">
            <h2 className="product-details__name">{product.productName}</h2>
            <p className="product-details__description">
              {product.productDiscription}
            </p>
            <p className="product-details__price">${product.productPrice}</p>
            <button
              onClick={() => handelAddToCart(product)}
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
