import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const Updateproduct = () => {

const { id } = useParams(); 
  const navigate = useNavigate();

 
  const [image, setImage] = useState('');
  const [company, setCompany] = useState('');
  const [item_name, setProduct] = useState('');
  const [original_price, setOriginal_Price] = useState('');
  const [current_price, setCurrent_price] = useState('');
  const [discount_percentage, setDiscount_percentage] = useState('');
  const [return_period, setReturn_period] = useState('');
  const [delivery_date, setDelivery_date] = useState('');
  const [rating, setRating] = useState('');

  
  useEffect(() => {
    axios.get(`http://127.0.0.1:8000/api/products/${id}`)
      .then((res) => {
        const p = res.data.products;
      
        setImage(p.image);
        
        setCompany(p.company);
        setProduct(p.item_name);
        setOriginal_Price(p.original_price);
        setCurrent_price(p.current_price);
        setDiscount_percentage(p.discount_percentage);
        setReturn_period(p.return_period);
        setDelivery_date(p.delivery_date);
        setRating(p.rating);

        
      })
      .catch((err) => console.log(err));
  }, [id]);





  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    if (image) formData.append('image', image);
    formData.append('company', company);
    formData.append('item_name', item_name);
    formData.append('original_price', original_price);
    formData.append('current_price', current_price);
    formData.append('discount_percentage', discount_percentage);
    formData.append('return_period', return_period);
    formData.append('delivery_date', delivery_date);
    formData.append('rating', rating);

   
    axios.post(`http://127.0.0.1:8000/api/products/${id}?_method=PUT`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      }
    })
    .then(() => navigate('/allproduct'))
    .catch((err) => console.log(err));
  };



  return (
    <div>
  <div class="container mt-5">
      
        <div className='row justify-content-center'>
          
          <div className='col-6 '>
            
    <form onSubmit={handleSubmit} className='container'>
   
              <img src={`http://localhost:8000/storage/${image}`} value={image} width="90" height="90"/>
               
               <div class="mb-3">
        <label for="name" class="form-label">Product Image</label>
        <input type="file"  class="form-control "    onChange={(e) => setImage(e.target.files[0])} />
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
        <input type="text" class="form-control"  value={original_price}  onChange={(e) => setOriginal_Price(e.target.value)} required/>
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
  <button class="btn btn-primary m-3 p-2" type="submit" >Update Product</button>
  
</div>
            </form>
          </div>
          </div>
        </div>
      </div>
  )
}

export default Updateproduct
