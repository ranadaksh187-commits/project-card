function ProductCard({ icon, name, price, rating, discount, inStock, addToCart }) {

  return (
    <div className="card">

      <div className="discount">-{discount}</div>

      <div className="icon">{icon}</div>

      <h2>{name}</h2>

      <p className="price">₹{price}</p>

      <p className="rating">⭐ {rating}</p>

      <p className={inStock ? "stock-green" : "stock-red"}>
        {inStock ? "In Stock" : "Out of Stock"}
      </p>

      <button
        className="cart-btn"
        onClick={addToCart}
        disabled={!inStock}
      >
        Add to Cart
      </button>

    </div>
  );
}

export default ProductCard;