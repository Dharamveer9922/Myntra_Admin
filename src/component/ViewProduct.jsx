import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function ViewProducts() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const navigate = useNavigate();
  const user = localStorage.getItem("user");

  // ✅ Products fetch from API
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/products")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setProducts(data);
          setFilteredProducts(data);
        } else if (Array.isArray(data.products)) {
          setProducts(data.products);
          setFilteredProducts(data.products);
        } else {
          console.error("Unexpected API response:", data);
          setProducts([]);
          setFilteredProducts([]);
        }
      })
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  // ✅ Search filter
  useEffect(() => {
    const result = products.filter(
      (p) =>
        p.company.toLowerCase().includes(search.toLowerCase()) ||
        p.item_name.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredProducts(result);
    setPage(1); // reset page after search
    setLastPage(Math.ceil(result.length / 5)); // 5 products per page
  }, [search, products]);

  // ✅ Delete Product
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      const res = await fetch(`http://127.0.0.1:8000/api/products/${id}`, {
        method: "DELETE",
      });
      const result = await res.json();

      if (res.ok) {
        alert("Product deleted successfully");
        setProducts(products.filter((p) => p.id !== id));
      } else {
        alert(result.message || "Failed to delete");
      }
    } catch (err) {
      console.error("Delete error:", err);
      alert("Server error, try again");
    }
  };

  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  // ✅ Pagination (5 per page)
  const start = (page - 1) * 5;
  const currentProducts = filteredProducts.slice(start, start + 5);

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

      {/* Main Content */}
      <div className="flex-grow-1 p-4 bg-light">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="mb-0">All Products</h3>
          {/* 🔍 Search bar */}
          <input
            type="text"
            className="form-control"
            style={{ width: "300px" }}
            placeholder="Search by Company or Item Name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {currentProducts.length === 0 ? (
          <p className="mt-3 text-center">No products available.</p>
        ) : (
          <table className="table table-bordered table-striped">
            <thead className="table-dark">
              <tr>
                <th>Image</th>
                <th>Company</th>
                <th>Item Name</th>
                <th>Original Price</th>
                <th>Current Price</th>
                <th>Discount %</th>
                <th>Return Period</th>
                <th>Delivery Date</th>
                <th>Rating</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {currentProducts.map((p) => (
                <tr key={p.id}>
                  <td>
                    {p.image ? (
                      <img
                        src={`http://127.0.0.1:8000/storage/${p.image}`}
                        alt={p.item_name}
                        style={{ maxWidth: "80px", maxHeight: "80px", objectFit: "cover" }}
                      />
                    ) : (
                      "No Image"
                    )}
                  </td>
                  <td>{p.company}</td>
                  <td>{p.item_name}</td>
                  <td>₹{p.original_price}</td>
                  <td>₹{p.current_price}</td>
                  <td>{p.discount_percentage}%</td>
                  <td>{p.return_period} Days</td>
                  <td>{p.delivery_date}</td>
                  <td>{p.rating}⭐</td>
                  <td>
                    <button
                      className="btn btn-sm btn-warning me-1"
                      onClick={() => navigate(`/editproduct/${p.id}`)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(p.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Pagination */}
        <div className="d-flex justify-content-center mt-3">
          <button
            className="btn btn-secondary mx-2"
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
          >
            Prev
          </button>
          <span className="mt-2">Page {page} of {lastPage}</span>
          <button
            className="btn btn-secondary mx-2"
            onClick={() => setPage(page + 1)}
            disabled={page === lastPage}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
