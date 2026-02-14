import { useState } from "react";
import { api } from "../api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();
  const [username,setU]=useState("");
  const [password,setP]=useState("");

  const login = async e => {
    e.preventDefault();
    const res = await api.post("/auth/login",{username,password});
    localStorage.setItem("token",res.data.token);
    localStorage.setItem("role",res.data.role);
    localStorage.setItem("username", username);
    nav("/dashboard");
  };

  return (
    <div className="vh-100 d-flex justify-content-center align-items-center"
      style={{
        background:"linear-gradient(135deg,#ff9a9e,#fad0c4)"
      }}>

      <form onSubmit={login}
        className="card p-4 shadow"
        style={{width:350}}>

        <h3 className="text-center mb-3">💖 Bienvenido Amor 💖</h3>

        <input className="form-control mb-3"
          placeholder="Usuario"
          onChange={e=>setU(e.target.value)} />

        <input type="password"
          className="form-control mb-3"
          placeholder="Contraseña"
          onChange={e=>setP(e.target.value)} />

        <button className="btn btn-danger w-100">
          Entrar 💘
        </button>
      </form>
    </div>
  );
}
