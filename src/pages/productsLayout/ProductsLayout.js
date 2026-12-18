import { Outlet } from "react-router-dom";
import StoreFooter from "../../Component/StoreFooter/StoreFooter";
export default function ProductsLayout() {
  return (
    <>
      <div className="productsContent">
        <Outlet />
      </div>

      <StoreFooter />
    </>
  );
}
