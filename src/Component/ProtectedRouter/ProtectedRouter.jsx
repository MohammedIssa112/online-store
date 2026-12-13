import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../AuthContext";

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user, isAdmin, loading } = useAuth();
  const location = useLocation();

  if (loading) return <p>جارٍ التحميل...</p>;

  // غير مسجّل: حوّله لصفحة الدخول واحفظ الصفحة التي أرادها
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // مسجّل لكن ليس أدمن
  if (adminOnly && !isAdmin) {
    return <Navigate to="/store" replace />;
  }

  return children;
}
