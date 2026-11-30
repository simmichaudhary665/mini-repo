import { useCart } from "../context/CartContext.jsx";

// One product in the grid
export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="card">
      <img src={product.image_url} alt={product.name} />
      <h3>{product.name}</h3>
      <p className="desc">{product.description}</p>
      <p className="price">${Number(product.price).toFixed(2)}</p>
      <button className="btn" onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
}
