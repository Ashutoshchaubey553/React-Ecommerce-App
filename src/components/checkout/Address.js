export default function Address({ next }) {
  return (
    <div className="fade">
      <label>Shipping Address</label>
      <textarea
        className="form-control address-box"
        placeholder="Enter full delivery address"
      />

      <button className="btn-primary-full" onClick={next}>
        Proceed to Payment →
      </button>
    </div>
  );
}

