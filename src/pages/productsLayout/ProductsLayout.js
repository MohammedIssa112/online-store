import { Outlet } from "react-router-dom";
import StoreHeader from "../../Component/StoreHeader/StoreHeader";
import StoreFooter from "../../Component/StoreFooter/StoreFooter";
export default function ProductsLayout() {
  return (
    <>
      <StoreHeader />

      <div className="productsContent">
        <Outlet />
      </div>

      <StoreFooter />
    </>
  );
}
