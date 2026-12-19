import { useAuth } from "../../Component/AuthContext";
import { useEffect, useMemo, useState } from "react";
import { getDocs, collection, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../firebase";
import Products from "../../Component/viewProduct/product";
import { addToCart } from "../../utils/cart/cart";
import { useNavigate } from "react-router-dom";
import "./style.css";
import SearchBox from "../../Component/SearchBox/SearchBox";
import ProductsSkeleton from "../../Component/ProductSkeleton/ProductSkeleton";
import { confirmAlert } from "react-confirm-alert";
import "react-confirm-alert/src/react-confirm-alert.css";
import { toast } from "react-toastify";
export default function Store() {
  const [products, setProducts] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [loading, setLoading] = useState(true);
  const { user, role } = useAuth();
  const [errorMessage, setErrorMessage] = useState(null);
  const navigate = useNavigate();
  useEffect(() => {
    async function getProducts() {
      try {
        const snapShot = await getDocs(collection(db, "products"));
        const products = snapShot.docs.map((product) => ({
          ...product.data(),
          productId: product.id,
        }));
        setErrorMessage(null);
        setProducts(products);
      } catch (error) {
        setErrorMessage(`error ${error.message}`);
      } finally {
        setLoading(false);
      }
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
  const filtredProducts = useMemo(() => {
    const q = searchInput.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (item) =>
        item.productName?.toLowerCase().startsWith(q) ||
        item.productName?.toLowerCase().includes(q),
    );
  }, [searchInput, products]);
  function handelProductsSearch(e) {
    setSearchInput(e.target.value);
  }
  async function handelDeleteProduct(productId) {
    confirmAlert({
      title: "confirm delete",
      message: "are you sure want delete product",
      closeOnClickOutside: true,
      buttons: [
        {
          label: "delete",
          onClick: async () => {
            try {
              await deleteDoc(doc(db, "products", productId));
              setProducts((prev) =>
                prev.filter((p) => p.productId !== productId),
              );
              toast("product has been deleted successfuly");
            } catch (error) {
              console.log(error);
            }
          },
        },
        {
          label: "cancel",
        },
      ],
    });
  }
  return (
    <div>
      <h1>Store</h1>
      <SearchBox value={searchInput} handelChange={handelProductsSearch} />
      <div className="products-container">
        {loading ? (
          <ProductsSkeleton />
        ) : errorMessage ? (
          <p>{errorMessage}</p>
        ) : (
          filtredProducts.map((pro) => (
            <div key={pro.productId}>
              <Products
                productId={pro.productId}
                onClick={() => console.log(pro.productId)}
                product={pro}
                imgSrc={pro.productImg}
                productName={pro.productName}
                productDiscription={pro.productDiscription}
                productPrice={pro.productPrice}
                addItem={handelAddToCart}
                inStore={true}
                isAdmin={role === "admin"}
                handelDelete={handelDeleteProduct}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
