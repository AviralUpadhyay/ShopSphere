import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, Search, Menu } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { count } = useCart();
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link to="/" className="brand"><span className="brand-mark">S</span> shop<span>sphere</span></Link>
        <nav className="main-nav">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/products">Shop</NavLink>
          <a href="/#about">About</a>
        </nav>
        <div className="nav-actions">
          <Link to="/products" className="icon-link" aria-label="Search products"><Search size={19}/></Link>
          <Link to="/cart" className="cart-link"><ShoppingBag size={19}/><span>Cart</span><b>{count}</b></Link>
        </div>
        <button className="mobile-menu" aria-label="Menu"><Menu size={22}/></button>
      </div>
    </header>
  );
}