import "./CartSkeleton.css";

export default function CartSkeleton({ count = 3 }) {
  return (
    <div className="cart-container">
      <div className="cart-header">
        <div className="sk sk-title" />
      </div>

      <div className="cart-content">
        <div className="cart-items">
          {Array.from({ length: count }).map((_, i) => (
            <div className="sk-item" key={i}>
              <div className="sk sk-img" />
              <div className="sk-info">
                <div className="sk sk-line sk-w60" />
                <div className="sk sk-line sk-w30" />
                <div className="sk sk-line sk-w40" />
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <div className="sk sk-line sk-w60" />
          <div className="sk sk-line" />
          <div className="sk sk-line" />
          <div className="sk sk-line" />
          <div className="sk sk-btn" />
        </div>
      </div>
    </div>
  );
}
