import { NavLink, Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase";
import { useAuth } from "../AuthContext";
import "./navBar.css";
import useCartCount from "../../utils/cart/useCartCount";
export default function Navbar() {
  const navigate = useNavigate();
  const { user, isAdmin, loading } = useAuth();
  const cartCount = useCartCount();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/store" className="navbar-logo">
        المتجر
      </Link>

      <div className="navbar-links">
        <NavLink to="/store">المنتجات</NavLink>
        {!isAdmin && !loading && (
          <NavLink to="/cart">
            السلة{" "}
            {cartCount > 0 && <span className="navbar-badge">{cartCount}</span>}
          </NavLink>
        )}
        {isAdmin && <NavLink to="/admin">لوحة التحكم</NavLink>}
      </div>

      <div className="navbar-auth">
        {user ? (
          <>
            <span className="navbar-user">
              {user.displayName || user.email}
            </span>
            <button
              className="navbar-btn navbar-btn-outline"
              onClick={handleLogout}
            >
              تسجيل الخروج
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="navbar-btn">
              تسجيل الدخول
            </Link>
            <Link to="/register" className="navbar-btn navbar-btn-outline">
              إنشاء حساب
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
