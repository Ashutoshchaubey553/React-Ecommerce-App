import { motion } from "framer-motion";

function Checkout() {
  return (
    <div className="container mt-5">
      <h2>Checkout</h2>

      <div className="checkout-steps">
        <div className="step active">1. Address</div>
        <div className="step">2. Payment</div>
        <div className="step">3. Confirm</div>
      </div>

      <motion.div
        className="checkout-box"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <input className="form-control mb-3" placeholder="Address" />
        <button className="btn btn-primary w-100">
          Proceed to Payment
        </button>
      </motion.div>
    </div>
  );
}

export default Checkout;
