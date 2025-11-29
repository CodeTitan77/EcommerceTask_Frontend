import { useNavigate, useParams } from "react-router-dom";
import { useContext, useState, useEffect, useMemo } from "react";
import useFetch from "../Custom/useFetch";
import Navbar from "../Components/Navbar1";
import { CardContext } from '../App';
import { toast } from 'react-toastify';

const ProductDetail = () => {
  
  const { id } = useParams();
  const navigate=useNavigate();
  const { data, loading, error } = useFetch(`https://ecommerce-task-backend-five.vercel.app/product/byId/${id}`);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("");
  const [isInWishlist, setIsInWishlist] = useState(false);
  const {cart,setCart,wish,setWish}=useContext(CardContext);

  useEffect(() => {
    if (data && data.data) {
      const exists = wish.find((item) => item._id === data.data._id);
      setIsInWishlist(!!exists);
    }
  }, [data, wish]);

  const wishListHandler = (data) => {
    const arr = wish.find((item) => item._id === data._id);
    
    if(arr){
      const narr = wish.filter((item) => item._id !== data._id);
      setWish(narr);
      localStorage.setItem('wish', JSON.stringify(narr));
      setIsInWishlist(false);
      toast.error('Item removed from wishlist!', {
        position: "top-right",
        autoClose: 2000,
      });
      return;
    }
    
    const narr = [...wish, data];
    setWish(narr);
    localStorage.setItem('wish', JSON.stringify(narr));
    setIsInWishlist(true);
    toast.success('Item added to wishlist!', {
      position: "top-right",
      autoClose: 2000,
    });
  }

  const cartHandler = (data) => {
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
      quantity:quantity,
      size:data.category[0]==="Clothing" ? selectedSize || "M" : "",
    }
    const narr= [...cart,order];
    setCart(narr);
    localStorage.setItem('cart',JSON.stringify(narr));
    toast.success('Item added to cart!', {
      position: "top-right",
      autoClose: 2000,
    });
    navigate('/cart');
  }

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <svg key={i} className="w-5 h-5 fill-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
        </svg>
      );
    }

    if (hasHalfStar) {
      stars.push(
        <svg key="half" className="w-5 h-5 fill-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4V6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"/>
        </svg>
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <svg key={`empty-${i}`} className="w-5 h-5 fill-gray-300" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
        </svg>
      );
    }

    return stars;
  };

  if (loading) return <div className="flex justify-center items-center h-screen"><span className="loading loading-spinner loading-lg"></span></div>;
  if (!data) return <p className="text-center text-2xl mt-10">No Result Found</p>;

  const product = data.data;

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />

      <div className="container mx-auto px-3 sm:px-4 md:px-6 py-4 sm:py-6 md:py-8">
        <div className="flex flex-col lg:flex-row gap-6 md:gap-8 bg-base-100 rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8">
          
          <div className="w-full lg:w-2/5 xl:w-1/3">
            <div className="card bg-base-100 shadow-xl">
              <figure className="h-64 sm:h-80 md:h-96 overflow-hidden rounded-t-2xl">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </figure>
              <div className="card-body p-4">
                <div className="card-actions flex-col gap-3">
                  <button onClick={()=>cartHandler(product)} className="btn bg-blue-500 hover:bg-blue-600 text-white border-none w-full gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    Add to Cart
                  </button>
                  <button 
                    onClick={()=>wishListHandler(product)} 
                    className={`btn w-full gap-2 ${isInWishlist ? 'btn-error' : 'btn-outline btn-primary'}`}
                  >
                    {isInWishlist ? (
                      <>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        Remove from Wishlist
                      </>
                    ) : (
                      <>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                        Add to Wishlist
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 space-y-4 sm:space-y-6">
          
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-800 leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 sm:gap-3">
              <div className="flex gap-1">
                {renderStars(product.rating)}
              </div>
              <span className="text-base sm:text-lg font-bold text-gray-700">{product.rating}</span>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 sm:p-6 rounded-xl">
              <span className="text-3xl sm:text-4xl md:text-5xl font-black text-blue-600">
                ₹{product?.price * quantity}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="flex flex-col items-center bg-gradient-to-br from-blue-50 to-blue-100 p-3 sm:p-4 rounded-xl">
                <svg className="w-8 h-8 sm:w-10 sm:h-10 text-blue-600 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <p className="text-xs sm:text-sm font-semibold text-gray-700 text-center">Secure Payment</p>
              </div>

              <div className="flex flex-col items-center bg-gradient-to-br from-green-50 to-green-100 p-3 sm:p-4 rounded-xl">
                <svg className="w-8 h-8 sm:w-10 sm:h-10 text-green-600 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-xs sm:text-sm font-semibold text-gray-700 text-center">Cash on Delivery</p>
              </div>

              <div className="flex flex-col items-center bg-gradient-to-br from-purple-50 to-purple-100 p-3 sm:p-4 rounded-xl">
                <svg className="w-8 h-8 sm:w-10 sm:h-10 text-purple-600 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
                <p className="text-xs sm:text-sm font-semibold text-gray-700 text-center">Free Delivery</p>
              </div>

              <div className="flex flex-col items-center bg-gradient-to-br from-orange-50 to-orange-100 p-3 sm:p-4 rounded-xl">
                <svg className="w-8 h-8 sm:w-10 sm:h-10 text-orange-600 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <p className="text-xs sm:text-sm font-semibold text-gray-700 text-center">10 Days Return</p>
              </div>
            </div>

            <div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-3">Quantity</h3>
              <div className="flex flex-row items-center gap-2">
                <button 
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))} 
                  className="w-10 h-10 border-2 border-black text-xl font-bold rounded-md flex items-center justify-center hover:bg-gray-100"
                >
                  −
                </button>

                <input 
                  type="number" 
                  min="1" 
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="input input-bordered w-20 sm:w-24 font-bold text-center"
                />

                <button 
                  onClick={() => setQuantity((prev) => prev + 1)} 
                  className="w-10 h-10 border-2 border-black text-xl font-bold rounded-md flex items-center justify-center hover:bg-gray-100"
                >
                  +
                </button>
              </div>
            </div>

            <div className={product.category[0] === "Clothing" ? "block" : "hidden"}>
              <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-3">Select Size</h3>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {product.sizes?.map((sz, index) => (
                  <label key={index} className="cursor-pointer">
                    <input 
                      type="radio" 
                      name="size" 
                      value={sz}
                      checked={selectedSize === sz}
                      onChange={(e) => setSelectedSize(e.target.value)}
                      className="hidden"
                    />
                    <div 
                      className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 border-2 rounded-lg flex items-center justify-center transition-all duration-200 font-bold text-sm sm:text-base ${
                        selectedSize === sz 
                          ? 'border-blue-500 bg-blue-500 text-white' 
                          : 'border-gray-300 hover:border-blue-500 hover:bg-blue-50'
                      }`}
                    >
                      {sz}
                    </div>
                  </label>
                ))}
              </div>
              {selectedSize && (
                <p className="text-sm text-gray-600 mt-2">Selected: <span className="font-bold">{selectedSize}</span></p>
              )}
            </div>

            <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-4 sm:p-6 rounded-xl">
              <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-3">Product Description</h3>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed font-light">
                {product.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
