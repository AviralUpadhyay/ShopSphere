import { Link } from "react-router-dom";
import { Star, ShoppingBag, ArrowUpRight } from "lucide-react";
import { useCart } from "../context/CartContext";

const money = (value) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-image">
        <img src={product.image} alt={product.name} loading="lazy"/>
        {product.tag && <span className="product-tag">{product.tag}</span>}
        <span className="quick-view"><ArrowUpRight size={17}/></span>
      </Link>
      <div className="product-info">
        <div className="product-meta"><span>{product.category}</span><span className="rating"><Star size={13} fill="currentColor"/> {product.rating}</span></div>
        <Link to={`/products/${product.id}`} className="product-name">{product.name}</Link>
        <div className="product-bottom"><div><strong>{money(product.price)}</strong><del>{money(product.oldPrice)}</del></div><button className="add-icon" onClick={() => addToCart(product)} aria-label={`Add ${product.name} to cart`}><ShoppingBag size={17}/></button></div>
      </div>
    </article>
  );
}