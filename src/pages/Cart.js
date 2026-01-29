import { motion } from "framer-motion";

function Cart() {
  return (
    <motion.div
      className="container mt-5 text-center"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2>🛒 Your Cart</h2>
      <p className="text-muted">
        Cart functionality coming soon...
      </p>
    </motion.div>
  );
}

export default Cart;


