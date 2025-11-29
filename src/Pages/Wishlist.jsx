import React from 'react'
import { useContext } from 'react';
import { CardContext } from '../App';
import Navbar from '../Components/Navbar1';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Wishlist = () => {
  const {wish, setWish,cart,setCart} = useContext(CardContext);
  
  const navigate= useNavigate();

  const removeHandler = (index) => {
    const narr = wish.filter((ele, index1) => index1 !== index);
    setWish(narr);
    localStorage.setItem('wish', JSON.stringify(narr));
    toast.error('Item removed from wishlist!', {
      position: "top-right",
      autoClose: 2000,
    });
  };

  const handleClick=()=>{
     navigate("/home");
  }

  const clickHandler=(data)=>{
     const arr = cart.find((item) => item.product._id === data._id);
    if(arr){
      toast.warning('Item already in cart!', {
        position: "top-right",
        autoClose: 2000,
      });
      return;
    }
     const order={
      product:data,
      quantity:1,
      size:data.category[0]==="Clothing"?"M":"",
    }
    const narr= [...cart,order];
     setCart(narr);
     localStorage.setItem('cart',JSON.stringify(narr));
    toast.success('Item moved to cart!', {
      position: "top-right",
      autoClose: 2000,
    });
    navigate('/cart');
  }

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />
      <div className="bg-gradient-to-r from-pink-600 to-purple-600 py-6 px-4">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white text-center">
          My Wishlist ({wish.length} items)
        </h1>
      </div>

      {wish.length > 0 ? (
        <div className="container mx-auto px-3 sm:px-4 md:px-6 py-4 sm:py-6 md:py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {wish.map((item, index) => (
              <div
                key={index}
                className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 h-full"
              >
                <figure className="h-48 sm:h-56 md:h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </figure>
                <div className="card-body p-3 sm:p-4">
                  <h2 className="card-title text-sm sm:text-base md:text-lg lg:text-xl font-bold text-gray-800 line-clamp-2">
                    {item.name}
                  </h2>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-xl sm:text-2xl font-bold text-blue-600">
                      ₹{item.price}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-600">
                    ⭐ {item.rating}
                  </p>

                 
                  <div className="card-actions flex-col gap-2 mt-4">
                    <button onClick={()=>clickHandler(item)} className="btn bg-blue-500 hover:bg-blue-600 text-white border-none btn-sm sm:btn-md w-full gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      <span className="text-xs sm:text-sm">Move to Cart</span>
                    </button>
                    
                    <button 
                      onClick={() => removeHandler(index)}
                      className="btn btn-outline btn-error btn-sm sm:btn-md w-full gap-2"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      <span className="text-xs sm:text-sm">Remove</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-96 px-4">
          <svg className="w-24 h-24 sm:w-32 sm:h-32 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-600 mb-2">Your Wishlist is Empty</h2>
          <p className="text-sm sm:text-base text-gray-500 mb-4">Add products you love to your wishlist!</p>
          <button onClick={()=>handleClick()} className="btn btn-primary">Start Shopping</button>
        </div>
      )}
    </div>
  );
};

export default Wishlist;