import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Layout from './pages/layout'
import Firstpage from './pages/Firstpage'
import Products from './components/Products'
import Login from './components/Login'
let router =createBrowserRouter([
          {
    path:"/",
    element:<Layout/>,
    children:[
      {
        index:true,
        element:<Firstpage/>
      },
      {
        path:"products",
        element:<Products/>
      },
      {
        path:"login",
        element:<Login/>
      }
    ]
  }
]

  
)
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
