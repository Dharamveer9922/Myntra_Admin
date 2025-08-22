import React from 'react'
import { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Addproduct = () => {
  const navigate = useNavigate();
  //const [file, setFile] = useState('');
  const [image, setImage] = useState('');
  const [company, setCompany] = useState('');
  const [item_name, setProduct] = useState('');
  const [original_price, setOrginal_Price] = useState('');
  const [current_price, setCurrent_price] = useState('');
  const [discount_percentage, setDiscount_percentage] = useState('');
  const [return_period, setReturn_period] = useState('');
  const [delivery_date, setDelivery_date] = useState('');
  const [rating, setRating] = useState('');

 console.log(image)
  const submitHandler = (e) => {
    e.preventDefault();
    const data = { image, company, item_name, original_price, current_price, discount_percentage, return_period, delivery_date, rating }
    
   console.log(image)
    axios.post("http://127.0.0.1:8000/api/products", data, {
  headers: {
    'Content-Type': 'multipart/form-data',
           }
    }
    )
      
      .then(() => {
     


        setCompany('');
        setProduct('');
        setOrginal_Price('');
        setCurrent_price('');
        setDiscount_percentage('');
        setReturn_period('');
        setDelivery_date('');
        setRating('');
      
      navigate('/allproduct');

     
    })
      .catch((error) => {
        console.log(error);
      });
  
  };


  return (
    <div>
  <div class="container mt-5">
      
        <div className='row justify-content-center'>
          
          <div className='col-6 '>
            
    <form onSubmit={submitHandler} className='container'>
   
              
               
       <div class="mb-3">
        <label for="name" class="form-label">Product Image</label>
        <input type="file"  class="form-control "    onChange={(e) => setImage(e.target.files[0])} required/>
      </div>
      
          
      <div class="mb-3">
        <label for="name" class="form-label">Company Name</label>
        <input type="text"  class="form-control "  value={company}  onChange={(e) => setCompany(e.target.value)} required/>
      </div>

      <div class="mb-3">
        <label for="name" class="form-label">Product Name</label>
        <input type="text" class="form-control"  value={item_name}  onChange={(e) => setProduct(e.target.value)} required/>
      </div>

     
      <div class="mb-3">
        <label for="price" class="form-label">Original_Price</label>
        <input type="text" class="form-control"  value={original_price}  onChange={(e) => setOrginal_Price(e.target.value)} required/>
          </div>
          

      <div class="mb-3">
        <label for="name" class="form-label">current_price</label>
        <input type="text" class="form-control"  value={current_price}  onChange={(e) => setCurrent_price(e.target.value)} required/>
          </div>
          
             <div class="mb-3">
        <label for="name" class="form-label">discount_percentage</label>
        <input type="text" class="form-control"  value={discount_percentage}  onChange={(e) => setDiscount_percentage(e.target.value)} required/>
          </div>
          

               <div class="mb-3">
        <label for="name" class="form-label">return_period</label>
        <input type="text" class="form-control"  value={return_period}  onChange={(e) => setReturn_period(e.target.value)} required/>
          </div>
          

               <div class="mb-3">
        <label for="name" class="form-label">delivery_date</label>
        <input type="date" class="form-control"  value={delivery_date}  onChange={(e) => setDelivery_date(e.target.value)} required/>
          </div>
          

               <div class="mb-3">
        <label for="name" class="form-label">rating</label>
        <input type="text" class="form-control"  value={rating}  onChange={(e) => setRating(e.target.value)} required/>
      </div>


    
     <div class="d-grid gap-2">
  <button class="btn btn-primary m-3 p-2" type="submit" >Add New Product</button>
  
</div>
            </form>
          </div>
          </div>
        </div>
      </div>
  )
}

export default Addproduct
