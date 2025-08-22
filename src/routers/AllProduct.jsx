import React, {useEffect,useState } from 'react'
import axios from 'axios';
import { Link } from 'react-router-dom';
const AllProduct = () => {
  const [getData, setData] = useState([]); 

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/products")
      .then((response) => {
        setData(response.data.products);

      })
      .catch((error) => {
        console.log("Fetch error:", error);
      });
  }, []);

  const deleteItem = (id) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this item?");
  if (confirmDelete) {
    axios.delete(`http://127.0.0.1:8000/api/products/${id}`)
      .then(() => {
        // Delete ke baad list wapas fetch karo
        axios.get("http://127.0.0.1:8000/api/products")
          .then((response) => {
            setData(response.data.products);
          })
          .catch((error) => {
            console.log("Fetch error after delete:", error);
          });
      })
      .catch((error) => {
        console.log("Delete error:", error);
      });
  }
};


  
  return (
    <div>
      
      <div className='container'>
        <h2>ALL PRODUCTS</h2>
      <table class="table table-success table-hover ">
  
        
         
    <thead class="table-dark ">
      <tr>
              <th>ID</th>
           <th>Image</th>
        <th>Company</th>
              <th>ItemName</th>
              <th>Original_price</th> 
              <th>current_price</th>
              <th>discount_percentage</th>
              <th>created_at</th>
              <th>updated_at</th>
              <th>rating</th>
              <th>Actions</th>
               <th>Actions</th>
      </tr>
    </thead>
          <tbody>
            
           
           
           {Array.isArray(getData) && getData.map((item) => (
                 <tr>
               <td key={item.id}>{item.id}</td>
                <td><img src={`http://localhost:8000/storage/${item.image}`} width="90" height="90"/></td>
        <td>{item.company}</td>
              <td>{item.item_name}</td>
              <td>{item.original_price}</td>
              <td>{item.current_price}</td>
              <td>{item.discount_percentage}</td>
              <td>{item.created_at.split("T")[0]}</td>
               <td>{ item.updated_at.split("T")[0]}</td>
               <td>{ item.rating}</td>
               <td><Link to={`/updateproduct/${item.id}`} type="button" class="btn btn-success">Edit</Link></td>
              <td><button type="button" onClick={()=>deleteItem(item.id)} class="btn btn-danger">Delete</button></td>
      </tr>
         ))}
    </tbody>
  </table>
    </div>
    </div>
  )
}

export default AllProduct
