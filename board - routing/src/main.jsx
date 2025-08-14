import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './routes/App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Create from './components/create.jsx';
import Postlist from './components/postlist.jsx';
//import { Router} from 'react-router-dom';


const router=createBrowserRouter([
  {path:"/",element:<App/>, children:[{path:"join",element:<div className='post'><Postlist ></Postlist></div>,loader:()=>{} },
    {path:"create-element2",element:<Create/>}]},
  
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}>
    </RouterProvider>

  </StrictMode>,
)
