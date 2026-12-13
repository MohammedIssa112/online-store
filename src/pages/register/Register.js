import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../../firebase";
import "./register.css";

const errorMessages = {
  "auth/email-already-in-use": "هذا الإيميل مسجّل مسبقاً",
  "auth/invalid-email": "صيغة الإيميل غير صحيحة",
  "auth/weak-password": "كلمة المرور ضعيفة (6 أحرف على الأقل)",
  "auth/operation-not-allowed": "طريقة التسجيل بالإيميل غير مفعّلة في Firebase",
  "auth/network-request-failed": "تحقق من اتصالك بالإنترنت",
};

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim()) return setError("الرجاء إدخال الاسم");
    if (form.password.length < 6)
      return setError("كلمة المرور يجب أن تكون 6 أحرف على الأقل");
    if (form.password !== form.confirmPassword)
      return setError("كلمتا المرور غير متطابقتين");

    setLoading(true);
    try {
      const cred = await createUserWithEmailAndPassword(
        auth,
        form.email,
        form.password,
      );

      await updateProfile(cred.user, { displayName: form.name });

      await setDoc(doc(db, "users", cred.user.uid), {
        name: form.name,
        email: form.email,
        role: "user",
        createdAt: serverTimestamp(),
      });

      navigate("/store");
    } catch (err) {
      setError(errorMessages[err.code] || "حدث خطأ، حاول مرة أخرى");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <form className="register-form" onSubmit={handleSubmit}>
        <h2>إنشاء حساب</h2>

        <input
          type="text"
          name="name"
          placeholder="الاسم الكامل"
          value={form.name}
          onChange={handleChange}
          required
        />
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
        <input
          type="password"
          name="confirmPassword"
          placeholder="تأكيد كلمة المرور"
          value={form.confirmPassword}
          onChange={handleChange}
          required
        />

        {error && <p className="register-error">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "جارٍ التسجيل..." : "تسجيل"}
        </button>

        <p className="register-footer">
          لديك حساب؟ <Link to="/login">تسجيل الدخول</Link>
        </p>
      </form>
    </div>
  );
}
