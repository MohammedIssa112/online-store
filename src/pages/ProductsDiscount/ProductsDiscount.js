import { Link } from "react-router-dom";

export default function ProductsDiscount() {
  return (
    <div>
      <h2>produts on discount</h2>
      <Link to={"/store"}>
        <button>back to store page</button>
      </Link>
    </div>
  );
}
