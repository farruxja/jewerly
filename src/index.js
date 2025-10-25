import React from 'react';


import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import App from './App';
import ReactDOM from 'react-dom/client';
import ErrorPage from './pages/ErrorPage';
import HomePage from './pages/HomePage';
import ShopePage from './pages/ShopePage';
import ProductPage from './pages/ProductPage';
import BlogPage from './pages/BlogPage';
import BlogCardPage from './pages/BlogCardPage';
import PolicePage from './pages/PolicePage';
import AboutePage from './pages/AboutePage';
import LoginPage from './pages/LoginPage';


const root = ReactDOM.createRoot(document.getElementById('root'));

const appRouter= createBrowserRouter([
  {
    element:<App/>,
    path:'/',
    errorElement:<ErrorPage/>,
    children:[
      {
        element: <HomePage/>,
        path:"/",
      },
     {
      
       element:<ShopePage/>,
       path:"/shop",
     },
     {
      element:<ProductPage/>,
      path:"/product",
     },
     
     {
      element:<BlogPage/>,
      path:"/blog",
     }
     ,
     {
      element:<BlogCardPage/>,
      path:"/bcard",
     }
     ,
     {
      element:<PolicePage/>,
      path:"/pol",
     }
     ,
     {
      element:<AboutePage/>,
      path:"/about",
     },
    {
      element:<LoginPage/>,
      path:"/login"
    }

     

    ]
  }
])
root.render(
  <React.StrictMode>
    <RouterProvider router={appRouter} />
  </React.StrictMode>
);


