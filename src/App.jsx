
import './App.css'
import Navbar from './Components/Navbar1'
import HomePage from './Pages/HomePage.jsx'
import CartPage from './Pages/CartPage.jsx'
import ProductDetails from './Pages/ProductDetails';
import Wishlist from './Pages/Wishlist';
import SignUp from './Pages/SignUp1';
import ProductDetail from './Pages/Product_Detail';
import {  BrowserRouter as Router,Route,  Routes } from 'react-router-dom';
import { createContext, useState } from 'react';
import Profile from './Pages/Profile.jsx';
import Checkout from './Pages/Checkout';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


  export const CardContext= createContext();
function App() {

  const [cart,setCart]=useState(()=>{
    const saved=localStorage.getItem('cart');
    return saved?JSON.parse(saved):[] ;
  });
  const [wish,setWish]=useState(()=>{
    const saved= localStorage.getItem('wish');
    return saved?JSON.parse(saved):[]

  });
  const [user,setUser]=useState({});

 

  return (
    
    <>
    <CardContext.Provider value={{cart,setCart,wish,setWish,user,setUser}}>
    <Router>
       <Routes>
        <Route path="/home" element={<HomePage/>}/>
         <Route path="/checkout" element={<Checkout/>}/>
         <Route path="/cart" element={<CartPage/>}/>
          <Route path="/wish" element={<Wishlist/>}/>
          <Route path="/profile" element={<Profile/>}/>
           <Route path="/product/category/:id" element={<ProductDetail/>}/>
            <Route path="/product/:category" element={<ProductDetails/>}/>
            <Route path="/" element={<SignUp/>}/>
       </Routes>
    </Router>
    <ToastContainer/>
    </CardContext.Provider>
   

       
    </>
  )
}

export default App
