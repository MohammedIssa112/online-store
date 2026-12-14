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
    alert("product has been added successfuly");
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
