import React from 'react'
import { useContext } from 'react';
import { CardContext } from '../App';
import Navbar from '../Components/Navbar1';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const CartPage = () => {
  const {cart, setCart, wish, setWish} = useContext(CardContext);
  const navigate=useNavigate();
  
  const removeHandler = (index) => {
    const narr = cart.filter((ele, index1) => index1 !== index);
    setCart(narr);
    localStorage.setItem('cart', JSON.stringify(narr));
    toast.error('Item removed from cart!', {
      position: "top-right",
      autoClose: 2000,
    });
  };

  const handlePlusQuantity = (index) => {
    const narr = cart.map((obj,ind)=>{
      if(ind==index){
         obj.quantity=obj.quantity+1;
      }
        return obj; 
    })
    setCart(narr);
    localStorage.setItem('cart', JSON.stringify(narr));
    toast.success('Quantity increased!', {
      position: "top-right",
      autoClose: 1500,
    });
  }
  
  const handleOrder=()=>{
    navigate("/checkout")
  }

  const handleMinusQuantity = (index) => {
   const narr = cart.map((obj,ind)=>{
      if(ind==index){
         obj.quantity=obj.quantity>1?obj.quantity-1:obj.quantity;
      }
        return obj; 
    })
    setCart(narr);
    localStorage.setItem('cart', JSON.stringify(narr));
    toast.info('Quantity decreased!', {
      position: "top-right",
      autoClose: 1500,
    });
  }
  
  const wishListHandler=(ind)=>{
     const narr=cart.filter((obj,index)=>index!=ind);
     setCart(narr);
    localStorage.setItem('cart', JSON.stringify(narr));
    const pro=cart[ind].product;
     const arr = wish.find((item) => item._id === pro._id);
    if(arr){
      toast.warning('Item already in Wishlist!', {
        position: "top-right",
        autoClose: 2000,
      });
      return;
    }
     setWish((prev)=>[...prev,pro]);
    localStorage.setItem('wish', JSON.stringify([...wish, pro]));
    toast.success('Item moved to wishlist!', {
      position: "top-right",
      autoClose: 2000,
    });
  }
  
  const totalPrice = cart.length > 0 
    ? cart.reduce((acc, curr) => acc + curr.quantity * curr.product.price, 0) 
    : 0;
  
  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />
      
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-6 px-4">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white text-center">
          My Cart ({cart.length} items)
        </h1>
      </div>

      {cart.length > 0 ? (
        <div className="container mx-auto px-3 sm:px-4 md:px-6 py-4 sm:py-6 md:py-8">
          <div className="flex flex-col lg:flex-row gap-4 md:gap-6">
            
            <div className="w-full lg:w-2/3">
              <div className="space-y-4">
                {cart.map((ele, index) => (
                  <div
                    key={index}
                    className="card bg-base-100 shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <div className="card-body p-3 sm:p-4 md:p-6">
                      <div className="flex flex-col sm:flex-row gap-4">
                        
                        <figure className="w-full sm:w-32 md:w-40 h-32 md:h-40 flex-shrink-0 overflow-hidden rounded-lg">
                          <img
                            src={ele.product.image}
                            alt={ele.product.name}
                            className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                          />
                        </figure>

                        <div className="flex-1 space-y-2">
                          <h2 className="text-base sm:text-lg md:text-xl font-bold text-gray-800">
                            {ele.product.name}
                          </h2>
                          
                          <div className="flex items-center gap-2">
                            <span className="text-xl sm:text-2xl font-bold text-blue-600">
                              ₹{ele.product.price}
                            </span>
                            <span className="text-xs sm:text-sm text-gray-600">
                              ⭐ {ele.product.rating}
                            </span>
                          </div>

                          <div className='flex items-center gap-2 sm:gap-3'>
                            <button 
                              onClick={() => handleMinusQuantity(index)}
                              className="btn btn-sm sm:btn-md btn-circle btn-outline hover:btn-error border-2"
                            >
                              <span className="text-lg font-bold">−</span>
                            </button>
                            
                            <span className="text-base sm:text-lg font-bold px-3 sm:px-4 py-1 sm:py-2 bg-base-200 rounded-lg min-w-[3rem] text-center">
                              {ele.quantity}
                            </span>
                            
                            <button 
                              onClick={() => handlePlusQuantity(index)}
                              className="btn btn-sm sm:btn-md btn-circle btn-outline hover:btn-success border-2"
                            >
                              <span className="text-lg font-bold">+</span>
                            </button>
                          </div>

                          {ele.product.category[0] === 'Clothing' && (
                            <p className="text-sm sm:text-base text-gray-600">
                              Size: <span className="font-bold">{ele.size}</span>
                            </p>
                          )}

                          <p className="text-base sm:text-lg font-bold text-gray-800">
                            Subtotal: ₹{ele.quantity * ele.product.price}
                          </p>
                          <div className='flex flex-row  px-4 mx-3'>
                          <button 
                            onClick={() => removeHandler(index)}
                            className="btn btn-outline btn-error btn-sm sm:btn-md gap-2 mt-2 mx-4 px-5"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                            Remove
                          </button>
                             <button 
                            onClick={() => wishListHandler(index)}
                            className="btn btn-outline btn-error btn-sm sm:btn-md gap-2 mt-2 "
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                            Add to Wishlist
                          </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="w-full lg:w-1/3">
              <div className="card bg-base-100 shadow-xl sticky top-4">
                <div className="card-body p-4 sm:p-6">
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">
                    Order Summary
                  </h2>

                  <div className="divider my-2"></div>

                  <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                    {cart.map((item, index) => (
                      <div key={index} className="flex justify-between items-start text-sm">
                        <div className="flex-1">
                          <p className="font-semibold text-gray-800">{item.product.name}</p>
                          {item.product.category[0] === "Clothing" && (
                            <p className="text-xs text-gray-500">Size: {item.size}</p>
                          )}
                          <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                        </div>
                        <p className="font-bold text-gray-800">₹{item.product.price * item.quantity}</p>
                      </div>
                    ))}
                  </div>

                  <div className="divider my-2"></div>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm sm:text-base">
                      <span className="text-gray-600">Total Products:</span>
                      <span className="font-semibold">{cart.length}</span>
                    </div>
                    
                    <div className="flex justify-between text-sm sm:text-base">
                      <span className="text-gray-600">Subtotal:</span>
                      <span className="font-semibold">₹{totalPrice}</span>
                    </div>
                    
                    <div className="flex justify-between text-sm sm:text-base">
                      <span className="text-gray-600">Shipping:</span>
                      <span className="font-semibold text-green-600">FREE</span>
                    </div>
                  </div>

                  <div className="divider my-2"></div>

                  <div className="flex justify-between items-center bg-gradient-to-r from-blue-50 to-purple-50 p-3 sm:p-4 rounded-lg mb-4">
                    <span className="text-lg sm:text-xl font-bold text-gray-800">Total:</span>
                    <span className="text-2xl sm:text-3xl font-black text-blue-600">₹{totalPrice}</span>
                  </div>

                  <button onClick={()=>handleOrder()}className="btn bg-blue-500 hover:bg-blue-600 text-white w-full text-base sm:text-lg gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-96 px-4">
          <svg className="w-24 h-24 sm:w-32 sm:h-32 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-600 mb-2">Your Cart is Empty</h2>
          <p className="text-sm sm:text-base text-gray-500 mb-4">Add some products to get started!</p>
        </div>
      )}
    </div>
  );
};

export default CartPage;