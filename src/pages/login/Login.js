import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../../firebase";
import "../register/register.css";
const errorMessages = {
  "auth/invalid-credential": "الإيميل أو كلمة المرور غير صحيحة",
  "auth/invalid-email": "صيغة الإيميل غير صحيحة",
  "auth/user-disabled": "هذا الحساب معطّل",
  "auth/too-many-requests": "محاولات كثيرة، حاول لاحقاً",
  "auth/network-request-failed": "تحقق من اتصالك بالإنترنت",
};

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const cred = await signInWithEmailAndPassword(
        auth,
        form.email,
        form.password,
      );

      // اقرأ الدور لتوجيه المستخدم للصفحة المناسبة
      const snap = await getDoc(doc(db, "users", cred.user.uid));
      const role = snap.exists() ? snap.data().role : "user";

      navigate(role === "admin" ? "/admin" : "/store");
    } catch (err) {
      setError(errorMessages[err.code] || "حدث خطأ، حاول مرة أخرى");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    setError("");
    setMessage("");
    if (!form.email)
      return setError("اكتب إيميلك أولاً ثم اضغط نسيت كلمة المرور");

    try {
      await sendPasswordResetEmail(auth, form.email);
      setMessage("تم إرسال رابط إعادة التعيين إلى إيميلك");
    } catch (err) {
      setError(errorMessages[err.code] || "تعذّر إرسال الرابط");
    }
  };

  return (
    <div className="register-page">
      <form className="register-form" onSubmit={handleSubmit}>
        <h2>تسجيل الدخول</h2>

        <input
          type="email"
          name="email"
          placeholder="البريد الإلكتروني"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="كلمة المرور"
          value={form.password}
          onChange={handleChange}
          required
        />

        {error && <p className="register-error">{error}</p>}
        {message && (
          <p style={{ color: "#188038", fontSize: 14, margin: 0 }}>{message}</p>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "جارٍ الدخول..." : "دخول"}
        </button>

        <p className="register-footer">
          <span
            onClick={handleReset}
            style={{ color: "#2563eb", cursor: "pointer" }}
          >
            نسيت كلمة المرور؟
          </span>
        </p>

        <p className="register-footer">
          ليس لديك حساب؟ <Link to="/register">إنشاء حساب</Link>
        </p>
      </form>
    </div>
  );
}
