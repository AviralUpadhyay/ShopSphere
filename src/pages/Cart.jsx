import { Link } from "react-router-dom";
import { ArrowLeft, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

const money = (value) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, subtotal } = useCart();
  if (!cart.length) return <main className="container page-section empty-state cart-empty"><div className="empty-icon"><ShoppingBag size={28}/></div><span className="eyebrow">YOUR BAG</span><h1>Your cart is taking a break.</h1><p>Looks like you haven't added anything yet.</p><Link to="/products" className="btn btn-dark">Explore products</Link></main>;
  return (
    <main className="container page-section">
      <Link to="/products" className="back-link"><ArrowLeft size={16}/> Continue shopping</Link>
      <div className="cart-heading"><div><span className="eyebrow">YOUR BAG</span><h1>Shopping cart<span>.</span></h1></div><span>{cart.reduce((n, item) => n + item.quantity, 0)} items</span></div>
      <div className="cart-layout">
        <div className="cart-items">{cart.map((item) => <article className="cart-item" key={item.id}><img src={item.image} alt={item.name}/><div className="cart-item-info"><span>{item.category}</span><h3>{item.name}</h3><b>{money(item.price)}</b><div className="quantity-control"><button onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label="Decrease quantity"><Minus size={14}/></button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="Increase quantity"><Plus size={14}/></button></div></div><button className="remove-btn" onClick={() => removeFromCart(item.id)} aria-label="Remove item"><Trash2 size={17}/></button></article>)}</div>
        <aside className="order-summary"><h2>Order summary</h2><div><span>Subtotal</span><b>{money(subtotal)}</b></div><div><span>Delivery</span><b className="free-label">FREE</b></div><div className="summary-total"><span>Total</span><strong>{money(subtotal)}</strong></div><button className="btn btn-dark checkout-btn" onClick={() => alert("Thank you! This is a demo project. Online checkout is not enabled.")}>Continue to checkout</button><small>Checkout is disabled in this demonstration project.</small></aside>
      </div>
    </main>
  );
}