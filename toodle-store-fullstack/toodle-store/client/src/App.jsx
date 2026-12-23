import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Shop from "./pages/Shop";
import Auth from "./pages/Auth";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import Admin from "./pages/Admin";
import { useStore } from "./context/StoreContext";
function Guard({children,admin=false}){const {user}=useStore();if(!user)return <Navigate to="/login" replace/>;if(admin&&user.role!=="admin")return <Navigate to="/" replace/>;return children;}
export default function App(){return <Layout><Routes><Route path="/" element={<Shop/>}/><Route path="/login" element={<Auth/>}/><Route path="/register" element={<Auth mode="register"/>}/><Route path="/cart" element={<Cart/>}/><Route path="/orders" element={<Guard><Orders/></Guard>}/><Route path="/admin" element={<Guard admin><Admin/></Guard>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></Layout>;}
