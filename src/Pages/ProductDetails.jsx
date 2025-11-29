import React, { createContext, useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import useFetch from '../Custom/useFetch';
import Navbar from '../Components/Navbar1';
import { CardContext } from '../App';
import { toast } from 'react-toastify';

const ProductDetails = () => {
  const [range, setRangeVal] = useState(20000);
  const [catMen, setCatMen] = useState(false);
  const [catWomen, setCatWomen] = useState(false);
  const [rating, setRating] = useState(null);
  const [sort, setSort] = useState("");
  const [display, setDisplay] = useState([]);
  const [search,setSearch]=useState("");
  const navigate=useNavigate();
  const {cart,wish,setWish,setCart}= useContext(CardContext);

  const { category } = useParams();
  let url;
  if(category==="All"){
      url = `https://ecommerce-task-backend-five.vercel.app/product`;
  }
  else{
    url =`https://ecommerce-task-backend-five.vercel.app/product/${category}`;
  }
  const { data, loading, error } = useFetch(url);
  
  useEffect(() => {
    if (data) {
      setDisplay(data.data);
    }
  }, [data]);

  const handleSearch = (value) => {
    const nArr1 = (data?.data || []).filter((dat) =>
      dat.name.toLowerCase().includes(value.toLowerCase())
    );
    setDisplay(nArr1);
  };

  const isInWishlist = (productId) => {
    return wish.find((item) => item._id === productId);
  };

  const wishHandler = (e, data) => {
    e.stopPropagation();
    const arr = wish.find((item) => item._id === data._id);
    
    if(arr){
      const narr = wish.filter((item) => item._id !== data._id);
      setWish(narr);
      localStorage.setItem('wish', JSON.stringify(narr));
      toast.error('Item removed from wishlist!', {
        position: "top-right",
        autoClose: 2000,
      });
      return;
    }
    
    const narr = [...wish, data];
    setWish(narr);
    localStorage.setItem('wish', JSON.stringify(narr));
    toast.success('Item added to wishlist!', {
      position: "top-right",
      autoClose: 2000,
    });
  }

  const cartHandler = (e, data) => {
    e.stopPropagation();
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
      size:data.category==="Clothing"?"M":"",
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
  
  const handleClick=(id)=>{
    navigate(`/product/category/${id}`);
  }

  const filterHandler = (range, men, women, rating, sort) => {
    const nArr = data?.data || [];
    let nArr1 = nArr.filter((dat) => dat.price <= Number(range));

    if (men || women) {
      nArr1 = nArr1.filter((dat) => {
        if (men && women) {
          return dat.clothCategory[0] === "Men" || dat.clothCategory[0] === "Women";
        } else if (men) {
          return dat.clothCategory[0] === "Men";
        } else if (women) {
          return dat.clothCategory[0] === "Women";
        }
        return true;
      });
    }

    if (rating !== null) {
      nArr1 = nArr1.filter((dat) => dat.rating >= rating);
    }

    if (sort !== '') {
      if (sort === "lowToHigh") {
        nArr1 = nArr1.sort((a, b) => a.price - b.price);
      } else {
        nArr1 = nArr1.sort((a, b) => b.price - a.price);
      }
    }
    
    setDisplay(nArr1);
  };

  const clearHandler = () => {
    setDisplay(data?.data || []);
    setRangeVal(20000);
    setCatMen(false);
    setCatWomen(false);
    setRating(null);
    setSort("");
  };

  return (
    <div>
      <Navbar search={search} setSearch={setSearch} handleSearch={handleSearch} />

      <div className='flex flex-col lg:flex-row'>
        <div className="w-full lg:w-80 p-3 sm:p-4 bg-base-100 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto shadow-lg">
          <div className='flex justify-between mb-4'>
            <h1 className="font-bold text-base sm:text-lg">Filter</h1>
            <h1 onClick={clearHandler} className="text-blue-500 text-sm sm:text-base cursor-pointer hover:underline">Clear</h1>
          </div>

          <div className="mb-4 sm:mb-6">
            <h2 className="font-semibold text-sm sm:text-base mb-2">Price Range (₹{range})</h2>
            <input
              onChange={(e) => {
                const nrange = e.target.value;
                setRangeVal(nrange);
                filterHandler(nrange, catMen, catWomen, rating, sort);
              }}
              type="range"
              min={0}
              max={20000}
              value={range}
              className="range range-primary"
              step={5000}
            />
            <div className="flex justify-between px-2.5 mt-2 text-[10px] sm:text-xs">
              <span>|</span><span>|</span><span>|</span><span>|</span><span>|</span>
            </div>
            <div className="flex justify-between px-2.5 mt-2 text-[10px] sm:text-xs">
              <span>0</span><span>5k</span><span>10k</span><span>20k</span>
            </div>
          </div>

          <div className={category !== "Clothing" ? "hidden" : "mb-4 sm:mb-6"}>
            <h1 className="font-semibold text-sm sm:text-base mb-2">Category</h1>
            <div className="bg-base-200 border-base-300 rounded-box border p-3 sm:p-4 space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={catMen}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setCatMen(checked);
                    filterHandler(range, checked, catWomen, rating, sort);
                  }}
                  className="checkbox checkbox-sm sm:checkbox-md checkbox"
                />
                <span className="text-sm sm:text-base">Men</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={catWomen}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setCatWomen(checked);
                    filterHandler(range, catMen, checked, rating, sort);
                  }}
                  className="checkbox checkbox-sm sm:checkbox-md checkbox"
                />
                <span className="text-sm sm:text-base">Women</span>
              </label>
            </div>
          </div>

          <div className="mb-4 sm:mb-6">
            <h1 className="font-semibold text-sm sm:text-base mb-3">Rating</h1>
            <div className="space-y-2">
              {[4, 3, 2, 1].map((num) => (
                <label key={num} className="flex items-center gap-2 cursor-pointer p-2 hover:bg-base-200 rounded-lg transition-colors">
                  <input
                    type="radio"
                    name="rating"
                    value={num}
                    onChange={(e) => {
                      const nRating = Number(e.target.value);
                      setRating(nRating);
                      filterHandler(range, catMen, catWomen, nRating, sort);
                    }}
                    checked={rating === num}
                    className="radio radio-sm sm:radio-md radio-warning"
                  />
                  <span className="text-sm sm:text-base flex items-center gap-1">
                    {num}★ & above
                  </span>
                </label>
              ))}
            </div>
          </div>
    
          <div className="mb-4 sm:mb-6">
            <h1 className="font-semibold text-sm sm:text-base mb-3">Sort By</h1>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer p-2 hover:bg-base-200 rounded-lg transition-colors">
                <input
                  type="radio"
                  name="sort"
                  value="lowToHigh"
                  onChange={(e) => {
                    const nSort = e.target.value;
                    setSort(nSort);
                    filterHandler(range, catMen, catWomen, rating, nSort);
                  }}
                  checked={sort === "lowToHigh"}
                  className="radio radio-sm sm:radio-md radio-primary"
                />
                <span className="text-sm sm:text-base">Price: Low to High</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer p-2 hover:bg-base-200 rounded-lg transition-colors">
                <input
                  type="radio"
                  name="sort"
                  value="highToLow"
                  onChange={(e) => {
                    const nSort = e.target.value;
                    setSort(nSort);
                    filterHandler(range, catMen, catWomen, rating, nSort);
                  }}
                  checked={sort === "highToLow"}
                  className="radio radio-sm sm:radio-md radio-primary"
                />
                <span className="text-sm sm:text-base">Price: High to Low</span>
              </label>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex-1 flex justify-center items-center h-64">
            <span className="loading loading-spinner loading-lg"></span>
          </div>
        ) : (
          <div className="flex-1 bg-slate-100 p-3 sm:p-4 md:p-6 lg:p-8">
            <h5 className='text-xl sm:text-2xl md:text-3xl lg:text-4xl py-2 sm:py-3 font-bold text-center mb-4 sm:mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'>
              Showing All Products in {category} ({display ? display.length : 0})
            </h5>

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4 md:gap-5 lg:gap-6 max-w-7xl mx-auto'>
              {data && display?.map((dat, index) => (
                <div
                  onClick={()=>handleClick(dat._id)} 
                  key={index}
                  className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 h-full flex flex-col cursor-pointer"
                >
                  <figure className="h-48 sm:h-56 md:h-64 overflow-hidden">
                    <img
                      src={dat.image}
                      alt={dat.name}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </figure>
                  <div className="card-body p-3 sm:p-4 flex flex-col flex-grow">
                    <div className="flex-grow">
                      <h2 className="card-title text-sm sm:text-base md:text-lg lg:text-xl font-bold text-gray-800 line-clamp-2">{dat.name}</h2>
                      <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-blue-600 mt-2">₹{dat.price}</h2>
                      <h2 className="text-xs sm:text-sm md:text-base font-bold text-gray-600">⭐ {dat.rating}</h2>
                    </div>

                    <div className="card-actions flex-col sm:flex-row gap-2 mt-3 sm:mt-4">
                      <button onClick={(e)=>cartHandler(e,dat)} className="btn bg-blue-500 hover:bg-blue-600 text-white border-none btn-sm sm:btn-md flex-1 gap-1 sm:gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <span className="text-xs sm:text-sm">Cart</span>
                      </button>
                      
                      {isInWishlist(dat._id) ? (
                        <button onClick={(e)=>wishHandler(e,dat)} className="btn btn-error btn-sm sm:btn-md flex-1 gap-1 sm:gap-2">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                          <span className="text-xs sm:text-sm">Remove</span>
                        </button>
                      ) : (
                        <button onClick={(e)=>wishHandler(e,dat)} className="btn btn-outline btn-primary btn-sm sm:btn-md flex-1 gap-1 sm:gap-2">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                          </svg>
                          <span className="text-xs sm:text-sm">Wishlist</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;