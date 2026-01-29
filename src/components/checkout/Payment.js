export default function Payment({ next, back }) {
  return (
    <div className="fade">
      <h4>Select Payment Method</h4>

      <div className="payment-option">
        <input type="radio" checked readOnly />
        <span>Credit / Debit Card</span>
      </div>

      <div className="payment-option">
        <input type="radio" readOnly />
        <span>Cash on Delivery</span>
      </div>

      <div className="btn-group">
        <button className="btn-secondary" onClick={back}>
          ← Back
        </button>
        <button className="btn-primary" onClick={next}>
          Confirm Order
        </button>
      </div>
    </div>
  );
}

