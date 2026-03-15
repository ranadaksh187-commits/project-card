import { useState } from "react";
import ProductCard from "./components/ProductCard";
import "./index.css";

function App() {

  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = () => {
    setCartCount(cartCount + 1);
  };

  return (
    <div className="container">

      <h1 className="title">🛍️ My Product Store</h1>

      <div className="cart">
        🛒 Cart Items: <span>{cartCount}</span>
      </div>

      <div className="card-container">

        <ProductCard
          icon="💻"
          name="Laptop"
          price={55000}
          rating="4.5"
          discount="10%"
          inStock={true}
          addToCart={handleAddToCart}
        />

        <ProductCard
          icon="🎧"
          name="Headphones"
          price={2000}
          rating="4.2"
          discount="5%"
          inStock={false}
          addToCart={handleAddToCart}
        />

        <ProductCard
          icon="⌚"
          name="Smart Watch"
          price={4500}
          rating="4.6"
          discount="15%"
          inStock={true}
          addToCart={handleAddToCart}
        />

        <ProductCard
          icon="📷"
          name="Camera"
          price={35000}
          rating="4.7"
          discount="20%"
          inStock={true}
          addToCart={handleAddToCart}
        />

      </div>

    </div>
  );
}

export default App;