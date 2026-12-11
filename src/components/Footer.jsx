import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="brand footer-brand"><span className="brand-mark">S</span> shop<span>sphere</span></Link>
          <p className="footer-copy">Thoughtful finds for everyday living. Discover quality, style and value in one place.</p>
        </div>
        <div><h4>Explore</h4><Link to="/products">All products</Link><Link to="/products">New arrivals</Link><Link to="/cart">Your cart</Link></div>
        <div><h4>Help</h4><a href="mailto:hello@shopsphere.example">Contact us</a><a href="#about">Shipping information</a><a href="#about">Returns & exchanges</a></div>
        <div><h4>Follow along</h4><div className="socials"><a href="https://instagram.com" aria-label="Instagram"><Instagram/></a><a href="https://facebook.com" aria-label="Facebook"><Facebook/></a><a href="https://twitter.com" aria-label="Twitter"><Twitter/></a></div><p className="small-note">Fresh finds. Better everyday.</p></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} ShopSphere. Demo project.</span><span>Designed with care <ArrowUpRight size={14}/></span></div>
    </footer>
  );
}