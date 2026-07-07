import React, { useState } from 'react'
import api from "../api/api";
import {useNavigate} from "react-router-dom";

function Login() {
  const [form,setForm] = useState({email:"" , password:""});
  const navigate = useNavigate();

const handleChange = (e) => {
  setForm({...form, [e.target.name]: e.target.value});
};
const handleLogin = async(e) => {
  try{
    e.preventDefault();
    const res = await api.post("/auth/login",form);
    localStorage.setItem("token",res.data.token);
    alert(res.data.message);
    navigate("/dashboard");
  }
  catch(err){
  alert(err.response?.data?.message || "login failed");
  
  console.log("login error",err);
  }
};
  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-100'>
    <form className='bg-white p-6 rounded-xl shadow-lg'onSubmit={handleLogin} >
    <h1 className='text-2xl font-bold mb-4'>Login</h1>
    <input type="email" name='email' placeholder='enter your email'className='w-full border p-2 mb-3 rounded' onChange={handleChange} />
    <input type="password" name='password' placeholder='enter your password' className='w-full border p-2 mb-3 rounded' onChange={handleChange} />
    <button type='submit' className='w-full bg-black text-white py-2 rounded'>Login</button>
    </form>
    </div>
  
  )
}

export default Login;