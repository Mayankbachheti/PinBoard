import './App.css'
import "bootstrap/dist/css/bootstrap.min.css";
import Header from '../components/header';
import Footer from '../components/footer';
import Sidebar from '../components/sidebar';
import Create from '../components/create';
import Postlist from '../components/postlist';
import PostlistProvider from '../store/PostlistStore';
import { useState } from 'react';
import { Outlet } from 'react-router-dom';
function App() {
  
  const [selctedtab,setselectedtab]=useState("Home");

  return (
    <PostlistProvider>
    
    
    <div className='app-container'>
    <Sidebar selectedtab={selctedtab} setselectedtab={setselectedtab}></Sidebar>
    <div className='content'>
    <Header></Header>
    {/*{selctedtab==="Home"? <div className='post'>
      <Postlist className="post" ></Postlist>
      </div> :<Create></Create> */}
      <Outlet ></Outlet>
    
    
    <Footer></Footer>
    </div>
    </div>
    </PostlistProvider>
    
   
  )
}

export default App
