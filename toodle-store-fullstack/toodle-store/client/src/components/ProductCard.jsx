import { ShoppingBag } from "lucide-react";
import { useStore } from "../context/StoreContext";
export default function ProductCard({ product }) {
  const { addToCart } = useStore();
  return <article className="product-card"><div className="product-image">{product.image ? <img src={product.image} alt={product.name}/> : <div className="image-placeholder">toodle.</div>}<span className="category-tag">{product.category}</span></div><div className="product-info"><div><h3>{product.name}</h3><p>{product.stock > 0 ? `${product.stock} available` : "Out of stock"}</p></div><strong>₹{product.price.toLocaleString("en-IN")}</strong></div><button className="add-btn" disabled={product.stock < 1} onClick={() => addToCart(product)}><ShoppingBag size={16}/>{product.stock < 1 ? "Sold out" : "Add to bag"}</button></article>;
}
