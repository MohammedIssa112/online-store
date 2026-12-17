import {
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  increment,
  collection,
  writeBatch,
} from "firebase/firestore";
import { db } from "../../firebase"; // الملف في src/utils/cart/ فالمسار ../../
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import "./cart.css";
export async function addToCart(uid, product) {
  const itemRef = doc(db, "users", uid, "cart", String(product.productId));
  const snap = await getDoc(itemRef);

  if (snap.exists()) {
    await updateDoc(itemRef, { quantity: increment(1) });
  } else {
    await setDoc(itemRef, {
      productId: product.productId,
      productName: product.productName,
      productPrice: Number(product.productPrice),
      productImg: product.productImg || "",
      quantity: 1,
    });
    toast.success(
      <div className="toast-cart">
        <p>Product added to cart successfully</p>
        <Link to="/cart" className="toast-cart-btn">
          View cart
        </Link>
      </div>,
      { autoClose: 4000, closeOnClick: false },
    );
  }
}

export async function changeQuantity(uid, productId, delta) {
  await updateDoc(doc(db, "users", uid, "cart", productId), {
    quantity: increment(delta),
  });
}

export async function removeFromCart(uid, productId) {
  await deleteDoc(doc(db, "users", uid, "cart", productId));
}
export async function clearCart(uid) {
  const snap = await getDocs(collection(db, "users", uid, "cart"));
  if (snap.empty) return;
  const batch = writeBatch(db);
  snap.docs.forEach((d) => batch.delete(d.ref));
  await batch.commit();
}
