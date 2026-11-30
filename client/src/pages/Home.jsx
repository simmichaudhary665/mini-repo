import { Link } from "react-router-dom";

// Simple landing page
export default function Home() {
  return (
    <div className="hero">
      <h1>Welcome to MiniShop</h1>
      <p>A small demo store built with React, Express and MySQL.</p>
      <Link to="/products" className="btn">Shop Now</Link>
    </div>
  );
}
