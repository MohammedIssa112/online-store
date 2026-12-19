import { useState, useContext, useRef } from "react";
import UserContext from "../UserContext";
import { db } from "../../firebase";
import { addDoc, collection } from "firebase/firestore";
import { imageToBase64 } from "../../utils/img/imgToBase64";
import "./style.css";
export default function AddProduct() {
  const { product, setProduct } = useContext(UserContext);
  const [name, setName] = useState("");
  const [discription, setDiscription] = useState("");
  const [price, setPrice] = useState("");
  const [imgUrl, setImgUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const imgRef = useRef(null);
  let id =
    product.length > 0 ? Math.max(...product.map((item) => item.id + 1)) : 1;
  const handelLoadingEnable =
    loading ||
    !name?.trim() ||
    !discription?.trim() ||
    !price?.trim() ||
    !imgUrl;
  async function handelAddProduct() {
    setLoading(true);
    setProduct((prev) => [
      ...prev,
      {
        id: id,
        productName: name,
        productDiscription: discription,
        productPrice: price,
        productImg: imgUrl,
      },
    ]);
    await addDoc(collection(db, "products"), {
      productId: id,
      productName: name,
      productDiscription: discription,
      productPrice: price,
      productImg: imgUrl,
    });
    setName("");
    setDiscription("");
    setPrice("");
    setImgUrl("");
    imgRef.current.value = "";
    setLoading(false);
  }
  async function handleImageChange(e) {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const base64 = await imageToBase64(file);

      // حد أمان: أقل بكثير من حد المستند (1MB)
      if (base64.length > 300000) {
        console.log("الصورة كبيرة، اختر صورة أصغر");
        return;
      }
      setImgUrl(base64);
    } catch {
      console.log("تعذّرت قراءة الصورة");
    }
  }
  const handelSubmit = (e) => {
    e.preventDefault();
  };
  return (
    <div className="form-container">
      <div className="form-header">
        <h2>Add New Product</h2>
        <p>Fill in the details to add a new product</p>
      </div>

      <form onSubmit={handelSubmit} className="product-form">
        <div className="form-group">
          <label htmlFor="productName">Product Name</label>
          <input
            type="text"
            id="productName"
            placeholder="Enter product name"
            onChange={(e) => setName(e.target.value)}
            value={name}
          />
        </div>

        <div className="form-group">
          <label htmlFor="productDescription">Description</label>
          <textarea
            id="productDescription"
            placeholder="Enter product description"
            rows="4"
            onChange={(e) => setDiscription(e.target.value)}
            value={discription}
          ></textarea>
        </div>

        <div className="form-group">
          <label htmlFor="productPrice">Price ($)</label>
          <input
            type="number"
            id="productPrice"
            placeholder="Enter product price"
            onChange={(e) => setPrice(e.target.value)}
            value={price}
          />
        </div>

        <div className="form-group">
          <label htmlFor="productImage">Product Image</label>
          <input
            ref={imgRef}
            type="file"
            id="productImage"
            accept="image/*"
            onChange={handleImageChange}
          />
        </div>

        <button
          style={{ cursor: handelLoadingEnable ? "not-allowed" : "pointer" }}
          disabled={handelLoadingEnable}
          onClick={handelAddProduct}
          className="submit-btn"
        >
          {loading ? "loading..." : "Add Product"}
        </button>
      </form>
    </div>
  );
}

// <div className="container">
//     <label htmlFor="porduct-name">product name</label>
//     <input onChange={e=>setName(e.target.value)} value={name} id="product-name" type="text" />
//     <label htmlFor="porduct-discription">pdoduct discription</label>
//     <input onChange={e=>setDiscription(e.target.value)} value={discription} id="product-discription" type="text" />
//     <label htmlFor="porduct-price">price</label>
//     <input onChange={e=>setPrice(e.target.value)} value={price} id="product-price" type="text" />
//     <label htmlFor="img">product image</label>
//     <input ref={imgRef} accept="image/*" onChange={e=> setImgUrl(URL.createObjectURL(e.target.files[0]))}  id="img" type="file" />
//     <button onClick={()=>{handelAddProduct()}}>Add product</button>
//     <button onClick={()=>{
//         console.log(product)
//     }}>print product</button>
// </div>
