import React from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const user = localStorage.getItem("user");


  const handleLogout = () => {
    localStorage.removeItem("user");
    alert("Logout successful!");
    navigate("/login");
  };

  return (
    <div className="d-flex" style={{ minHeight: "100vh" }}>
      {/* Sidebar */}
      <div className="bg-dark text-white p-3" style={{ width: "250px" }}>
        <h3 className="text-center mb-4">🛒 Admin Panel</h3>
        <ul className="nav flex-column">
          <li className="nav-item mb-2">
            <Link to="*"  className="nav-link text-white">📊 Dashboard</Link>
          </li>
          <li className="nav-item mb-2">
            <Link to="/addproduct" className="nav-link text-white me-2">➕ Add Product</Link>
     
          </li>
          <li>   <Link to="/viewproduct" className=" nav-link text-white">📦 View Products</Link></li>
          <li className="nav-item mb-2">
            <a href="#" className="nav-link text-white">🛒 Orders</a>
          </li>
          <li className="nav-item mb-2">
            <a href="#" className="nav-link text-white">👥 Customers</a>
          </li>
        </ul>
        <button className="btn btn-danger w-100 mt-4" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1 p-4 bg-light">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <p>Welcome,</p>

        </div>

        {/* Stats Cards */}
        <div className="row mb-4">
          <div className="col-md-3">
            <div className="card shadow-sm border-0">
              <div className="card-body text-center">
                <h5>📦 Products</h5>
                <h3>120</h3>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card shadow-sm border-0">
              <div className="card-body text-center">
                <h5>🛒 Orders</h5>
                <h3>45</h3>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card shadow-sm border-0">
              <div className="card-body text-center">
                <h5>👥 Customers</h5>
                <h3>85</h3>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card shadow-sm border-0">
              <div className="card-body text-center">
                <h5>💰 Revenue</h5>
                <h3>₹75,000</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Section */}
        <div className="card shadow-sm border-0">
          <div className="card-header bg-white">
            <h5 className="mb-0">Recent Orders</h5>
          </div>
          <div className="card-body">
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Customer</th>
                  <th>Product</th>
                  <th>Status</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>Amit Kumar</td>
                  <td>T-shirt</td>
                  <td><span className="badge bg-success">Delivered</span></td>
                  <td>₹999</td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>Neha Sharma</td>
                  <td>Hoodie</td>
                  <td><span className="badge bg-warning">Pending</span></td>
                  <td>₹1,499</td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>Rohit Verma</td>
                  <td>Cap</td>
                  <td><span className="badge bg-danger">Cancelled</span></td>
                  <td>₹499</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
