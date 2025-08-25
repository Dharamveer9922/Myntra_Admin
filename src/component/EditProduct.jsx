import React, { useState, useEffect } from "react";
import { useParams,Link, useNavigate } from "react-router-dom";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    company: "",
    item_name: "",
    original_price: "",
    current_price: "",
    discount_percentage: "",
    return_period: "",
    delivery_date: "",
    rating: "",
    image: "",
  });

  const [preview, setPreview] = useState("");

  // 🟢 Fetch single product
  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        console.log("API Response:", data);

        if (data.products) {
          setProduct(data.products);

          // Image preview set
          if (data.products.image) {
            setPreview(`http://127.0.0.1:8000/${data.products.image}`);
          }
        }
      })
      .catch((err) => console.error("Error fetching product:", err));
  }, [id]);

  // 🟢 Handle input change
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image" && files[0]) {
      const reader = new FileReader();
      reader.onload = () => setPreview(reader.result);
      reader.readAsDataURL(files[0]);

      setProduct({ ...product, image: files[0] }); // file store
    } else {
      setProduct({ ...product, [name]: value });
    }
  };

  // 🟢 Handle submit (PUT request)
  const handleSubmit = (e) => {
  e.preventDefault();

  const formData = new FormData();
  formData.append("company", product.company);
  formData.append("item_name", product.item_name);
  formData.append("original_price", product.original_price);
  formData.append("current_price", product.current_price);
  formData.append("discount_percentage", product.discount_percentage);
  formData.append("return_period", product.return_period);
  formData.append("delivery_date", product.delivery_date);
  formData.append("rating", product.rating);

  // 👇 agar user ne nayi image select ki hai tabhi append karo
  if (product.image instanceof File) {
    formData.append("image", product.image);
  }

  fetch(`http://127.0.0.1:8000/api/products/${id}`, {
    method: "POST", // 👈 Laravel ko file ke saath update karne ke liye POST + _method=PUT
    body: (() => {
      formData.append("_method", "PUT"); // Laravel ko bolne ke liye ki ye update hai
      return formData;
    })(),
  })
    .then((res) => res.json())
    .then((data) => {
      console.log("Update response:", data);
      navigate("/viewproduct");
    })
    .catch((err) => {
      console.error("Error updating product:", err);
    });
  };
   const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };



  return (
    <div className="d-flex" style={{ minHeight: "100vh" }}>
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

      
      <form onSubmit={handleSubmit} className="mx-5 p-2">
        <h4 className="text-center mb-4">Edit Product</h4>
        <input
          type="text"
          name="company"
          className="form-control mb-3"
          placeholder="Company"
          value={product.company || ""}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="item_name"
          className="form-control mb-3"
          placeholder="Item Name"
          value={product.item_name || ""}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="original_price"
          className="form-control mb-3"
          placeholder="Original Price"
          value={product.original_price || ""}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="current_price"
          className="form-control mb-3"
          placeholder="Current Price"
          value={product.current_price || ""}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="discount_percentage"
          className="form-control mb-3"
          placeholder="Discount %"
          value={product.discount_percentage || ""}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="return_period"
          className="form-control mb-3"
          placeholder="Return Period"
          value={product.return_period || ""}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="delivery_date"
          className="form-control mb-3"
          value={product.delivery_date || ""}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="rating"
          className="form-control mb-3"
          placeholder="Rating"
          value={product.rating || ""}
          onChange={handleChange}
          required
        />

        <input
          type="file"
          name="image"
          className="form-control mb-2"
          onChange={handleChange}
        />

        {preview && (
          <img
            src={`http://127.0.0.1:8000/storage/${product.image}`}
            alt="Preview"
            className="img-thumbnail mb-3"
            style={{ maxWidth: "150px" }}
          />
        )}

        <div className="d-flex justify-content-between">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate("/viewproduct")}
          >
            Cancel
          </button>
          <button type="submit" className="btn btn-success">
            Update
          </button>
        </div>
      </form>
    </div>
  );
}
