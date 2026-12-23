import { createContext, useContext, useEffect, useState } from "react";
import api from "../api";
const StoreContext = createContext(null);
export function StoreProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("toodle_user") || "null"));
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("toodle_cart") || "[]"));
  useEffect(() => localStorage.setItem("toodle_cart", JSON.stringify(cart)), [cart]);
  const login = data => { localStorage.setItem("toodle_token", data.token); localStorage.setItem("toodle_user", JSON.stringify(data.user)); setUser(data.user); };
  const logout = () => { localStorage.removeItem("toodle_token"); localStorage.removeItem("toodle_user"); setUser(null); };
  const addToCart = product => setCart(old => {
    const found = old.find(x => x._id === product._id);
    return found ? old.map(x => x._id === product._id ? { ...x, quantity: Math.min(x.quantity + 1, product.stock) } : x) : [...old, { ...product, quantity: 1 }];
  });
  const updateQty = (id, quantity) => setCart(old => old.map(x => x._id === id ? { ...x, quantity } : x).filter(x => x.quantity > 0));
  const clearCart = () => setCart([]);
  return <StoreContext.Provider value={{ user, login, logout, cart, addToCart, updateQty, clearCart }}>{children}</StoreContext.Provider>;
}
export const useStore = () => useContext(StoreContext);
