import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard.jsx";
import { API_URL } from "../api.js";

// Loads products from the API (which reads the MySQL products table)
export default function Products() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/api/products`)
      .then((res) => res.json())
      .then(setProducts)
      .catch(() => setError("Could not load products"));
  }, []);

  return (
    <div>
      <h2>Products</h2>
      {error && <p className="error">{error}</p>}
      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
