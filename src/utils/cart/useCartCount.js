import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase";
import { useAuth } from "../../Component/AuthContext";

export default function useCartCount() {
  const { user } = useAuth();
  const [count, setCount] = useState(0);

  useEffect(() => {
    // غير مسجّل: لا توجد سلة
    if (!user) {
      setCount(0);
      return;
    }

    const unsub = onSnapshot(
      collection(db, "users", user.uid, "cart"),
      (snap) => {
        setCount(snap.size);
      },
      (error) => console.error(error),
    );

    return unsub; // يوقف الاستماع عند الخروج أو تغيّر المستخدم
  }, [user]);

  return count;
}
