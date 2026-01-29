export default function Review({ back }) {
  return (
    <div className="fade text-center">
      <h3>🎉 Order Confirmed</h3>
      <p>Your order has been placed successfully.</p>

      <button className="btn-secondary" onClick={back}>
        ← Go Back
      </button>
    </div>
  );
}

