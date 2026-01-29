import { motion } from "framer-motion";

function ProductCard({ product, addToCart }) {
  return (
    <motion.div
      className="col-md-4 mb-4"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.05 }}
    >
      <div className="card shadow product-card">
        <img
          src={product.image}
          className="card-img-top"
          alt={product.name}
          style={{ height: "200px", objectFit: "cover" }}
        />
    


        <div className="card-body text-center">
          <h5>{product.name}</h5>
          <p className="fw-bold text-success">₹{product.price}</p>

          <motion.button
            className="btn btn-primary"
            whileTap={{ scale: 0.9 }}
            onClick={() => addToCart(product)}
          >
            Add to Cart 🛒
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export default ProductCard;


