import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Star, ShieldCheck, Truck, ShoppingBag } from "lucide-react";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";

const money = (value) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  const { addToCart } = useCart();
  if (!product) return <main className="container page-section empty-state"><h2>Product not found</h2><Link className="btn btn-dark" to="/products">Back to shop</Link></main>;

  return (
    <main className="container detail-page">
      <Link to="/products" className="back-link"><ArrowLeft size={16}/> Back to collection</Link>
      <div className="detail-grid">
        <div className="detail-image"><img src={product.image} alt={product.name}/></div>
        <div className="detail-copy"><span className="eyebrow">{product.category}</span><h1>{product.name}</h1><div className="detail-rating"><Star size={16} fill="currentColor"/> {product.rating} <span>({product.reviews} reviews)</span></div><div className="detail-price">{money(product.price)} <del>{money(product.oldPrice)}</del></div><p>{product.description}</p><button className="btn btn-dark add-wide" onClick={() => addToCart(product)}><ShoppingBag size={18}/> Add to cart</button><div className="detail-perks"><div><Truck/> <span>Reliable delivery</span></div><div><ShieldCheck/> <span>Quality checked</span></div></div><small className="demo-disclaimer">Demo store: checkout and payment are not enabled.</small></div>
      </div>
    </main>
  );
}