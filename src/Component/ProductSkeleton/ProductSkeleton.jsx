import "./ProductSkeleton.css";

export default function ProductsSkeleton({ count = 8 }) {
  return (
    <div className="products-container">
      {Array.from({ length: count }).map((_, i) => (
        <div className="sk-product" key={i}>
          <div className="sk sk-product-img" />
          <div className="sk sk-line sk-w60" />
          <div className="sk sk-line" />
          <div className="sk sk-line sk-w40" />
          <div className="sk sk-btn" />
        </div>
      ))}
    </div>
  );
}
