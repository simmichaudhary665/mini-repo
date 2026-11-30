import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { API_URL } from "../api.js";

// Address form + order summary. "Place Order" saves the order in MySQL.
export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const { token } = useAuth();
  const [form, setForm] = useState({ fullName: "", address: "", city: "", zip: "" });
  const [orderId, setOrderId] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch(`${API_URL}/api/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }), // attach token if logged in
        },
        body: JSON.stringify({ ...form, items }),
      });
      const data = await res.json();
      if (!res.ok) return setError(data.message);
      setOrderId(data.orderId);
      clearCart(); // empty the cart after a successful order
    } catch {
      setError("Could not reach the server");
    }
  };

  // Success screen
  if (orderId) {
    return (
      <div className="hero">
        <h2>Order placed successfully!</h2>
        <p>Your order number is #{orderId}. Thank you for shopping.</p>
        <Link to="/products" className="btn">Continue Shopping</Link>
      </div>
    );
  }

  if (items.length === 0) {
    return <p>Your cart is empty. <Link to="/products">Browse products</Link></p>;
  }

  return (
    <div className="checkout">
      <form className="form" onSubmit={handleSubmit}>
        <h2>Shipping Address</h2>
        <input name="fullName" placeholder="Full name" value={form.fullName} onChange={handleChange} required />
        <input name="address" placeholder="Street address" value={form.address} onChange={handleChange} required />
        <input name="city" placeholder="City" value={form.city} onChange={handleChange} required />
        <input name="zip" placeholder="ZIP code" value={form.zip} onChange={handleChange} required />
        {error && <p className="error">{error}</p>}
        <button className="btn" type="submit">Place Order</button>
      </form>

      <div className="summary">
        <h2>Order Summary</h2>
        {items.map((i) => (
          <p key={i.id}>{i.name} x {i.quantity} <span>${(i.price * i.quantity).toFixed(2)}</span></p>
        ))}
        <h3>Total: ${total.toFixed(2)}</h3>
      </div>
    </div>
  );
}
