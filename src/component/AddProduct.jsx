import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function AddProduct() {
  const [formData, setFormData] = useState({
    company: "",
    item_name: "",
    original_price: "",
    current_price: "",
    discount_percentage: "",
    return_period: "",
    delivery_date: "",
    rating: "",
  });

  const [image, setImage] = useState(null);
  const navigate = useNavigate(); // ✅ navigate hook

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(formData).forEach((key) => data.append(key, formData[key]));
    if (image) data.append("image", image);

    try {
      await axios.post("http://127.0.0.1:8000/api/products", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("✅ Product added successfully!");
      
      // ✅ Redirect to viewproduct
      navigate("/viewproduct");

      // Reset form
      setFormData({
        company: "",
        item_name: "",
        original_price: "",
        current_price: "",
        discount_percentage: "",
        return_period: "",
        delivery_date: "",
        rating: "",
      });
      setImage(null);
    } catch (err) {
      console.error(err);
      alert("❌ Failed to add product");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };
  return (
    <div className="container-fluid mt-4">
      <div className="row">
       {/* Sidebar */}
<div className="bg-primary text-white p-3" style={{ width: "220px" }}>
        <h4 className="mb-4">Admin Panel</h4>
        <ul className="nav flex-column">
          <li className="nav-item mb-2">
            <Link className="nav-link text-white" to="/dashboard">Dashboard</Link>
          </li>
          <li className="nav-item mb-2">
            <Link className="nav-link text-white" to="/addproduct">Add Product</Link>
          </li>
          <li className="nav-item mb-2">
            <Link className="nav-link text-white" to="/viewproduct">View Products</Link>
          </li>
          <li className="nav-item mt-4">
            <button className="btn btn-danger w-100" onClick={handleLogout}>Logout</button>
          </li>
        </ul>
      </div>


        {/* Main Content */}
        <div className="col-md-9">
          <div className="card shadow p-4 rounded-3">
            <h4 className="mb-3 text-center">Add Product</h4>
            <form onSubmit={handleSubmit} encType="multipart/form-data">
              <div className="mb-3">
                <label className="form-label">Company</label>
                <input
                  type="text"
                  className="form-control"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Item Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="item_name"
                  value={formData.item_name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Original Price</label>
                <input
                  type="number"
                  className="form-control"
                  name="original_price"
                  value={formData.original_price}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Current Price</label>
                <input
                  type="number"
                  className="form-control"
                  name="current_price"
                  value={formData.current_price}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Discount (%)</label>
                <input
                  type="number"
                  className="form-control"
                  name="discount_percentage"
                  value={formData.discount_percentage}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Return Period (days)</label>
                <input
                  type="text"
                  className="form-control"
                  name="return_period"
                  value={formData.return_period}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Delivery Date</label>
                <input
                  type="date"
                  className="form-control"
                  name="delivery_date"
                  value={formData.delivery_date}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Rating (0-5)</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="5"
                  className="form-control"
                  name="rating"
                  value={formData.rating}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Product Image</label>
                <input
                  type="file"
                  className="form-control"
                  onChange={handleFileChange}
                  accept="image/*"
                />
              </div>

              <button type="submit" className="btn btn-primary w-100">
                Add Product
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
