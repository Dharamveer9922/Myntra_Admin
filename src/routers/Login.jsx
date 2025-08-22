import React from 'react'
import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
const Login = () => {

const navigate = useNavigate();
  const[email, setEmail] = useState("");
  const[password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    const data = {email,password }
    
    axios.post("http://127.0.0.1:8000/api/login", data)
      .then(() => {
     
        setEmail('');
        setPassword('');

        alert('Login Successfull')
        navigate('/app');
        
    })
      .catch((error) => {
        console.log(error);
        alert('Invalid Username or Password')
      });
  
  };
    











  return (
    <div>
  <div className="row justify-content-center m-5">
        <div className="col-6 ">
      <h2>Login</h2>

      <div className='container'>
      <form onSubmit={submitHandler}>
  
  <div className="form-group">
    <label htmlFor="exampleInputEmail1">Email address</label>
    <input type="text" value={email} onChange={(e) => setEmail(e.target.value)}className="form-control w-50"  placeholder="Enter email"/>
  </div>
  <div className="form-group">
    <label htmlFor="exampleInputPassword1">Password</label>
    <input type="text" value={password} onChange={(e) => setPassword(e.target.value)} className="form-control w-50"  placeholder="Password"/>
  </div>
          <button type="submit"  className="btn btn-success my-5">Login</button>
        </form>
        </div>




        </div>
        </div>

    </div>
  )
}

export default Login
