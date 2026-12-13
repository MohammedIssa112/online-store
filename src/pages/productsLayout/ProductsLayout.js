import { Outlet } from "react-router-dom";
export default function ProductsLayout() {
  return (
    <>
      <div style={{ width: "100%", height: "100px" }}>
        <h2>products header</h2>
      </div>

      <div className="productsContent">
        <Outlet />
      </div>

      <div style={{ width: "100%", height: "100px" }}>
        <h2>products footer</h2>
      </div>
    </>
  );
}
