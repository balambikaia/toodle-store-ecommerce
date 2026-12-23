import { useEffect, useState } from "react";
import api from "../api";
const steps=["Placed","Processing","Shipped","Delivered"];
export default function Orders() {
 const [orders,setOrders]=useState([]),[error,setError]=useState("");
 useEffect(()=>{api.get("/orders/my").then(r=>setOrders(r.data)).catch(e=>setError(e.response?.data?.message||"Could not load orders."));},[]);
 return <section className="page"><span className="eyebrow">THE JOURNEY HOME</span><h1>Your orders</h1>{error&&<p className="error">{error}</p>}{!orders.length&&!error?<div className="empty-panel">No orders yet. Your next favourite might be waiting in the shop.</div>:<div className="orders-list">{orders.map(o=><article className="order-card" key={o._id}><div className="order-top"><div><span className="eyebrow">ORDER #{o._id.slice(-7).toUpperCase()}</span><p>{new Date(o.createdAt).toLocaleDateString("en-IN",{dateStyle:"medium"})}</p></div><span className={`status status-${o.status.toLowerCase()}`}>{o.status}</span></div><div className="order-items">{o.items.map((i,n)=><p key={n}>{i.name} <span>× {i.quantity}</span></p>)}</div><div className="track">{steps.map((s,i)=><div className={`track-step ${steps.indexOf(o.status)>=i&&o.status!=="Cancelled"?"done":""}`} key={s}><i></i><span>{s}</span></div>)}</div><div className="order-bottom"><span>Delivering to: {o.shippingAddress}</span><strong>₹{o.total.toLocaleString("en-IN")}</strong></div></article>)}</div>}</section>;
}
