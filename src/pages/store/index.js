import UserContext from "../../Component/UserContext";
import CartContext from "../../Component/CartContext";
import { useAuth } from "../../Component/AuthContext";
import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDocs, collection } from "firebase/firestore";
import { db } from "../../firebase";
import Products from "../../Component/viewProduct/product";
import { addToCart } from "../../utils/cart/cart";
import { useNavigate } from "react-router-dom";

import "./style.css";
export default function Store() {
  // const { product } = useContext(UserContext);
  // const { setCart } = useContext(CartContext);
  const [products, setProducts] = useState([]);
  const { isAdmin, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    async function getProducts() {
      const snapShot = await getDocs(collection(db, "products"));
      const products = snapShot.docs.map((product) => ({
        ...product.data(),
        productId: product.id,
      }));
      return setProducts(products);
    }
    getProducts();
  }, []);

  async function handelAddToCart(product) {
    if (!user) {
      return navigate("/login");
    }
    try {
      console.log("userId : " + user.uid);
      await addToCart(user.uid, product);
    } catch (error) {
      console.log(error.message);
    }
  }

  return (
    <div>
      <h1>Store</h1>
      <div className="products-container">
        {products.map((pro) => (
          <div key={pro.productId}>
            <Products
              product={pro}
              imgSrc={pro.productImg}
              productName={pro.productName}
              productDiscription={pro.productDiscription}
              productPrice={pro.productPrice}
              addItem={handelAddToCart}
            />
            {/* <button onClick={handelAddToCart}>cart</button> */}
          </div>
        ))}
      </div>
    </div>
  );
}
