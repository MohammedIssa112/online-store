import CartComponent from "../../Component/Cart/Cart";
import { useAuth } from "../../Component/AuthContext";
import "./style.css";
import { useEffect, useState } from "react";
import { onSnapshot, collection } from "firebase/firestore";
import { db } from "../../firebase";
import {
  changeQuantity,
  removeFromCart,
  clearCart,
} from "../../utils/cart/cart";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import CartSkeleton from "../../Component/CartSkeleton/CartSkeleton";
export default function Cart() {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  useEffect(() => {
    toast.dismiss();

    if (!user) {
      setLoading(false);
      return;
    }

    const unsub = onSnapshot(
      collection(db, "users", user.uid, "cart"),
      (snap) => {
        setCart(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
        setLoading(false);
      },
      (error) => console.error(error),
    );

    return unsub; // يوقف الاستماع عند مغادرة الصفحة
  }, [user]);
  const totalPrice = cart.reduce((total, item) => {
    return total + item.productPrice * item.quantity;
  }, 0);
  if (loading) return <CartSkeleton />;
  if (cart.length < 1) {
    return (
      <div>
        <h1>
          cart is empty go to store to buy some things{" "}
          <Link to={"/store"}>
            <button className="cart-btn">view store</button>
          </Link>
        </h1>
      </div>
    );
  }
  return (
    <>
      <div className="cart-container">
        <div className="cart-header">
          <h2>Shopping Cart</h2>
          <span>cart items: {cart.length}</span>
          <button
            className="product-details__btn"
            onClick={() => {
              clearCart(user.uid);
            }}
          >
            clear cart
          </button>
        </div>

        <div className="cart-content">
          <div className="cart-items">
            {cart.map((item) => {
              return (
                <div key={item.id}>
                  {item.quantity > 0 && (
                    <div>
                      <CartComponent
                        productName={item.productName}
                        productPrice={item.productPrice}
                        productQuantity={item.quantity}
                        imgSrc={item.productImg}
                        increesQuantity={() => {
                          changeQuantity(user.uid, item.productId, 1);
                        }}
                        decreesQuantity={() => {
                          changeQuantity(user.uid, item.productId, -1);
                        }}
                        productId={item.id}
                        itemPrice={item.productPrice * item.quantity}
                        removeItemFromCart={() => {
                          removeFromCart(user.uid, item.id);
                        }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          {/* Order Summary */}
          <div className="cart-summary">
            <h3>Order Summary</h3>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>${totalPrice}</span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <div className="summary-row">
              <span>Discount</span>
              <span>$0.00</span>
            </div>

            <hr />

            <div className="summary-total">
              <span>Total</span>
              <span>${totalPrice}</span>
            </div>

            <button className="checkout-btn">Proceed to Checkout</button>
          </div>
        </div>
      </div>
    </>
  );
}
