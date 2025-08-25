import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import Login from "./routerss/Login.jsx";
import Signup from "./routerss/Signup.jsx";
import AddProduct from "./component/AddProduct.jsx";
import ViewProduct from "./component/ViewProduct.jsx";
import EditProduct from "./component/EditProduct.jsx";
import Dashboard from "./component/Dashboard.jsx";
import ProtectedRoute from "./component/ProtectedRoute.jsx";
import ProductDetails from "./component/ProductDetails.jsx";


const router = createBrowserRouter([
  { path: "/", element: <Login /> },
  { path: "/login", element: <Login /> },
  { path: "/signup", element: <Signup /> },

  {
    path: "/addproduct",
    element: (
      <ProtectedRoute>
        <AddProduct />
      </ProtectedRoute>
    ),
  },
  {
  path: "/editproduct/:id",
  element: (
    <ProtectedRoute>
      <EditProduct />
    </ProtectedRoute>
  ),
  },
  {
  path: "/product/:id",
  element: (
    <ProtectedRoute>
      <ProductDetails />
    </ProtectedRoute>
  ),
},
  {
    path: "/viewproduct",
    element: (
      <ProtectedRoute>
        <ViewProduct />
      </ProtectedRoute>
    ),
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    ),
  },
]);


// ✅ Render app
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
