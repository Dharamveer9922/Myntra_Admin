import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css'
import { createBrowserRouter,RouterProvider } from 'react-router-dom';
import App from './App.jsx'
import Home from './routers/Home.jsx';
import AllProduct from './routers/AllProduct.jsx';
import Addproduct from './routers/Addproduct.jsx';
import Updateproduct from './routers/Updateproduct.jsx';
import Signup from './routers/Signup.jsx';
import Login from './routers/Login.jsx';
import ProtectedRoute from './component/ProtectedRoute';


const router = createBrowserRouter([
  
  {
    path: "/",
    element: <App/>,
    children: [
      {
        path: "/", element: <Home/>
      },

      {
        path: "/addproduct", element: <Addproduct />
      },


      {
        path: "/updateproduct/:id", element: <Updateproduct />
      },
     

      {
        path: "/login", element: <Login />
      },


      {
        path: "/allproduct", element: <AllProduct />
      },

      

       {
        path: "/signup", element: <Signup />
      },

    ],
  },

  
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router}/>
  </StrictMode>,
)
