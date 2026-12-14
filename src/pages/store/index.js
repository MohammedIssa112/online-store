import { useAuth } from "../../Component/AuthContext";
import { useEffect, useState } from "react";
import { getDocs, collection } from "firebase/firestore";
import { db } from "../../firebase";
import Products from "../../Component/viewProduct/product";
import { addToCart } from "../../utils/cart/cart";
import { Link, useNavigate } from "react-router-dom";

import "./style.css";
export default function Store() {
  const [products, setProducts] = useState([]);
  const { user } = useAuth();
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
            <Link to={`${pro.productId}`}>
              <Products
                onClick={() => console.log(pro.productId)}
                product={pro}
                imgSrc={pro.productImg}
                productName={pro.productName}
                productDiscription={pro.productDiscription}
                productPrice={pro.productPrice}
                addItem={handelAddToCart}
              />
            </Link>

            {/* <button onClick={handelAddToCart}>cart</button> */}
          </div>
        ))}
      </div>
    </div>
  );
}
