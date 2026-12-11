import { Link } from "react-router-dom";
import { ArrowRight, Truck, ShieldCheck, Headphones, Sparkles } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow"><Sparkles size={14}/> THE EVERYDAY EDIT</span>
            <h1>Find your next<br/><em>favourite thing.</em></h1>
            <p>Good design. Great finds. Everyday essentials chosen to make life a little better.</p>
            <div className="hero-actions"><Link to="/products" className="btn btn-dark">Explore collection <ArrowRight size={17}/></Link><a href="#featured" className="text-link">See what's new</a></div>
            <div className="hero-proof"><div className="avatar-stack"><span>J</span><span>M</span><span>A</span></div><span><b>1,200+</b> happy discoveries</span></div>
          </div>
          <div className="hero-visual">
            <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200" alt="Curated fashion and lifestyle collection"/>
            <div className="floating-note"><span className="note-dot"></span><div><b>Curated for you</b><small>Fresh picks, every day</small></div></div>
            <div className="hero-stamp">STYLE<br/>MEETS<br/>EVERYDAY</div>
          </div>
        </div>
      </section>
      <section className="benefits container">
        <div><Truck/><span><b>Thoughtful delivery</b><small>Carefully packed, right to you</small></span></div>
        <div><ShieldCheck/><span><b>Quality picks</b><small>Products worth keeping</small></span></div>
        <div><Headphones/><span><b>Here to help</b><small>Friendly customer support</small></span></div>
      </section>
      <section className="section container" id="featured">
        <div className="section-heading"><div><span className="eyebrow">HANDPICKED FOR YOU</span><h2>Popular right now<span>.</span></h2><p>Pieces that bring a little more joy to the everyday.</p></div><Link to="/products" className="text-link">View all products <ArrowRight size={16}/></Link></div>
        <div className="product-grid">{products.slice(0, 4).map((p) => <ProductCard key={p.id} product={p}/>)}</div>
      </section>
      <section className="promo container">
        <div><span className="eyebrow">A BETTER EVERYDAY STARTS HERE</span><h2>Make room for<br/><em>something good.</em></h2><Link to="/products" className="btn btn-light">Shop the collection <ArrowRight size={17}/></Link></div>
        <img src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=1000" alt="Warm minimal home interior"/>
      </section>
    </>
  );
}