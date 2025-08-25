import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data); // 👈 API se aaya data set karo
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching product:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <h2 className="text-center mt-5">Loading...</h2>;
  }

  if (!product) {
    return <h2 className="text-center mt-5">Product not found</h2>;
  }

    const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="container d-flex justify-content-center mt-5">
      <div className="card shadow p-3" style={{ width: "22rem" }}>
        <img
          
          src={
  product.image
    ? `http://127.0.0.1:8000/storage/${product.image}`
    : "/images/default.png"
}

        
          alt={product.item_name}
          className="card-img-top rounded"
          style={{ height: "250px", objectFit: "cover" }}
        />
        <div className="card-body text-center">
          <h4 className="card-title">{product.item_name}</h4>
          <h5 className="text-success">₹{product.current_price}</h5>
          <p className="card-text">Original Price: ₹{product.original_price}</p>
          <p className="card-text">{product.discount_percentage}% Off</p>
          <p className="card-text">Return Period: {product.return_period} days</p>
          <p className="card-text">Delivery: {product.delivery_date}</p>
          <p className="card-text">⭐ {product.rating}</p>

          <button
            className="btn btn-outline-secondary w-100 mt-2"
            onClick={() => navigate(-1)}
          >
            ⬅ Back
          </button>
        </div>
      </div>
    </div>
  );
}
