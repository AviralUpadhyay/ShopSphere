import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { products, categories } from "../data/products";

export default function Products() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");

  const visible = useMemo(() => {
    let result = products.filter((p) => (category === "All" || p.category === category) &&
      `${p.name} ${p.category}`.toLowerCase().includes(query.toLowerCase()));
    if (sort === "low") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "high") result = [...result].sort((a, b) => b.price - a.price);
    if (sort === "rating") result = [...result].sort((a, b) => b.rating - a.rating);
    return result;
  }, [query, category, sort]);

  return (
    <main className="container page-section">
      <div className="page-intro"><span className="eyebrow">THE SHOP</span><h1>Find your <em>something.</em></h1><p>Explore our edit of everyday favourites, made for living well.</p></div>
      <div className="toolbar">
        <div className="search-box"><Search size={18}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products..." aria-label="Search products"/></div>
        <div className="sort-box"><SlidersHorizontal size={17}/><select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products"><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rating">Top rated</option></select></div>
      </div>
      <div className="category-row">{categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={category === item ? "category-chip active" : "category-chip"}>{item}</button>)}</div>
      <div className="results-line"><span>{visible.length} products</span><span>Showing our current collection</span></div>
      {visible.length ? <div className="product-grid">{visible.map((p) => <ProductCard key={p.id} product={p}/>)}</div> : <div className="empty-state"><h3>No products found</h3><p>Try another search or category.</p><button className="btn btn-dark" onClick={() => {setQuery(""); setCategory("All");}}>Clear filters</button></div>}
    </main>
  );
}