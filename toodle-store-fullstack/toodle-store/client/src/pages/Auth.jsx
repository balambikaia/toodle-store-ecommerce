import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import { useStore } from "../context/StoreContext";
export default function Auth({ mode="login" }) {
  const [form,setForm] = useState({name:"",email:"",password:""}), [error,setError] = useState(""), [busy,setBusy] = useState(false);
  const { login } = useStore(); const navigate=useNavigate(); const register=mode==="register";
  const submit=async e=>{e.preventDefault();setBusy(true);setError("");try{const r=await api.post(`/auth/${register?"register":"login"}`,form);login(r.data);navigate(r.data.user.role==="admin"?"/admin":"/");}catch(err){setError(err.response?.data?.message||"Something went wrong.");}finally{setBusy(false);}};
  return <section className="auth-wrap"><div className="auth-card"><span className="eyebrow">WELCOME TO TOODLE</span><h1>{register?"Make yourself at home.":"Lovely to see you."}</h1><p>{register?"Create an account to start collecting your favourites.":"Sign in to continue shopping."}</p><form onSubmit={submit}>{register&&<input required placeholder="Your name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>}<input required type="email" placeholder="Email address" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/><input required minLength="8" type="password" placeholder="Password (8+ characters)" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>{error&&<p className="error">{error}</p>}<button className="dark-btn full" disabled={busy}>{busy?"Please wait...":register?"Create account":"Sign in"}</button></form><p className="auth-switch">{register?"Already have an account?":"New around here?"} <Link to={register?"/login":"/register"}>{register?"Sign in":"Create an account"}</Link></p></div></section>;
}
