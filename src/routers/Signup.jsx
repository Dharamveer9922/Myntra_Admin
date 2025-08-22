import { useState } from "react"
import { useNavigate } from 'react-router-dom';

import axios from "axios";
const Signup = () => {
const navigate = useNavigate();
  const[name, setName] = useState("");
  const[email, setEmail] = useState("");
  const[password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    const data = {name,email,password }
    
    axios.post("http://127.0.0.1:8000/api/register", data)
      .then(() => {
       setName('');
        setEmail('');
        setPassword('');

        navigate('/login');

    })
      .catch((error) => {
        console.log(error);
      });
  
  };
    


  return (
    <div>
      <div className="row justify-content-center m-5">
        <div className="col-6 ">
      <h2>Signup</h2>
<div className='container'>
      <form onSubmit={submitHandler}>
          <div className="form-group">
    <label htmlFor="exampleInputEmail1">Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="form-control w-50"  placeholder="Enter Name"/>
        </div> 
        
  <div className="form-group">
    <label htmlFor="exampleInputEmail1">Email address</label>
    <input type="text" value={email} onChange={(e) => setEmail(e.target.value)}className="form-control w-50"  placeholder="Enter email"/>
  </div>
  <div className="form-group">
    <label htmlFor="exampleInputPassword1">Password</label>
    <input type="text" value={password} onChange={(e) => setPassword(e.target.value)} className="form-control w-50"  placeholder="Password"/>
  </div>

          <button type="submit"  className="btn btn-primary my-5">Signup</button>
        </form>
        </div>
        </div>
        
      </div>
      </div>
  )
}

export default Signup
