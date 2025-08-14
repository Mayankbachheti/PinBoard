import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Create from './components/create.jsx';
import { Postlist } from './store/PostlistStore.jsx';


{/*const router=createBrowserRouter([
  {path:"/",element:<App/>, children:[{path:"join",element:<Postlist></Postlist>},
    {path:"create-element2",element:<Create/>}]},
  
]);*/}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/*<RouterProvider router={router}/>*/}
    <App></App>

  </StrictMode>,
)
