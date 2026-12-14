import "./App.css";
import Admin from "./pages/admin";
import Store from "./pages/store";
import Cart from "./pages/Cart/Cart";
import UserContext from "./Component/UserContext";
import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import CartContext from "./Component/CartContext";
import NotFound from "./pages/NotFound/NotFound";
import ProductsDiscount from "./pages/ProductsDiscount/ProductsDiscount";
import ProductsLayout from "./pages/productsLayout/ProductsLayout";
import Register from "./pages/register/Register";
import Login from "./pages/login/Login";
import Navbar from "./Component/navBar/NavBar";
import ProtectedRoute from "./Component/ProtectedRouter/ProtectedRouter";
import ProductDetails from "./Component/ProductDetails/ProductDetails";
function App() {
  const [product, setProduct] = useState([]);
  const productContextValue = { product, setProduct };
  const [cart, setCart] = useState([]);
  const cartContextValue = { cart, setCart };
  return (
    <div className="App">
      <UserContext.Provider value={productContextValue}>
        <CartContext.Provider value={cartContextValue}>
          <Navbar />
          <Routes>
            <Route
              path="/admin"
              element={
                <ProtectedRoute adminOnly>
                  <Admin />
                </ProtectedRoute>
              }
            />
            <Route path="/" element={<Store />} />
            <Route
              path="/cart"
              element={
                <ProtectedRoute>
                  <Cart />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<NotFound />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/store" element={<ProductsLayout />}>
              <Route index element={<Store />} />
              <Route path=":productId" element={<ProductDetails />} />
              <Route path="productsDiscount" element={<ProductsDiscount />} />
            </Route>
          </Routes>
        </CartContext.Provider>
      </UserContext.Provider>
    </div>
  );
}

export default App;
