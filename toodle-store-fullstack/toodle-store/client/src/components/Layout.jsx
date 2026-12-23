import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, UserRound, Package, LayoutDashboard, LogOut } from "lucide-react";
import { useStore } from "../context/StoreContext";
export default function Layout({ children }) {
  const { user, logout, cart } = useStore();
  return <><header className="topbar"><Link className="brand" to="/">toodle<span>.</span></Link><nav><NavLink to="/">Shop</NavLink>{user && <NavLink to="/orders"><Package size={16}/> Orders</NavLink>}{user?.role === "admin" && <NavLink to="/admin"><LayoutDashboard size={16}/> Admin</NavLink>}</nav><div className="nav-actions"><Link className="icon-link" to="/cart"><ShoppingBag size={19}/><b>{cart.reduce((n,x)=>n+x.quantity,0)}</b></Link>{user ? <button className="user-pill" onClick={logout}><LogOut size={15}/>{user.name.split(" ")[0]}</button> : <Link className="user-pill" to="/login"><UserRound size={16}/> Sign in</Link>}</div></header><main>{children}</main><footer><span className="brand">toodle<span>.</span></span><p>Little things, lovely living.</p><small>Student project · Demo checkout only</small></footer></>;
}
