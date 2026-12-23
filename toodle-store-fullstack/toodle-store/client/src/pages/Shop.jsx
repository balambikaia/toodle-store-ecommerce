import { useEffect, useState } from "react";
import { Search, ArrowDown } from "lucide-react";
import api from "../api";
import ProductCard from "../components/ProductCard";
export default function Shop() {
  const [products,setProducts] = useState([]), [search,setSearch] = useState(""), [category,setCategory] = useState("All"), [error,setError] = useState("");
  useEffect(() => { api.get("/products", { params: { search, category } }).then(r=>setProducts(r.data)).catch(()=>setError("Could not load products. Is the backend running?")); },[search,category]);
  const categories = ["All",...new Set(products.map(p=>p.category))];
  return <><section className="hero"><div className="hero-copy"><span className="eyebrow">THE LITTLE ONLINE MARKET</span><h1>Find your<br/><em>everyday lovely.</em></h1><p>Thoughtful picks for your desk, your wardrobe and everywhere in between.</p><a className="dark-btn" href="#catalog">Explore the collection <ArrowDown size={16}/></a></div><div className="hero-art"><div className="sun"></div><div className="hero-note">a little<br/>something<br/>for you ✳</div><div className="hero-caption">CURATED WITH CARE — 001</div></div></section><section id="catalog" className="catalog"><div className="section-heading"><div><span className="eyebrow">GOOD FINDS, RIGHT THIS WAY</span><h2>The collection</h2></div><label className="searchbox"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search products..."/></label></div><div className="filters">{categories.map(c=><button key={c} className={category===c?"filter active":"filter"} onClick={()=>setCategory(c)}>{c}</button>)}</div>{error && <p className="error">{error}</p>}<div className="product-grid">{products.map(p=><ProductCard key={p._id} product={p}/>)}</div>{!products.length&&!error&&<p className="empty">No products found. Try another search.</p>}</section></>;
}
