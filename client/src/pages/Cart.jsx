import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

// Shows cart items with quantity controls, remove button and total
export default function Cart() {
  const { items, updateQuantity, removeFromCart, total } = useCart();

  if (items.length === 0) {
    return (
      <div>
        <h2>Your Cart</h2>
        <p>Your cart is empty. <Link to="/products">Browse products</Link></p>
      </div>
    );
  }

  return (
    <div>
      <h2>Your Cart</h2>
      {items.map((item) => (
        <div className="cart-row" key={item.id}>
          <img src={item.image_url} alt={item.name} />
          <div className="cart-info">
            <h4>{item.name}</h4>
            <p>${item.price.toFixed(2)}</p>
          </div>
          <div className="qty">
            <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
          </div>
          <p className="line-total">${(item.price * item.quantity).toFixed(2)}</p>
          <button className="remove" onClick={() => removeFromCart(item.id)}>Remove</button>
        </div>
      ))}
      <h3 className="total">Total: ${total.toFixed(2)}</h3>
      <Link to="/checkout" className="btn">Proceed to Checkout</Link>
    </div>
  );
}
