import { useState, useEffect } from "react";
import Navbar from "../Components/Navbar1";
import { useNavigate } from "react-router-dom";
import useFetch from "../Custom/useFetch";

const Profile = () => {
  
   const userId1= JSON.parse(localStorage.getItem('user')).data._id;
   const [val1,setVal1]=useState("");
   const [val2,setVal2]=useState("");
   const [user,setUser]=useState(null);
   const [firstAddress,setFirstAddress]=useState(false);
   const [secondAddress,setSecondAddress]=useState(false);
   const {loading,data,error}=useFetch( `https://ecommerce-task-backend-five.vercel.app/order/${userId1}`);
   
   useEffect(()=>{
    const fetchUser=async ()=>{
        const res= await fetch(`https://ecommerce-task-backend-five.vercel.app/user/id/${userId1}`);
        const data1=await res.json();
        setUser(data1.data);
    }
    fetchUser();
   },[]);
   
  const handleFirstAddress=async()=>{
    try{
      const res= await fetch(`https://ecommerce-task-backend-five.vercel.app/user/change/${userId1}`,{
      method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          address: val1,
          secondAddress: user.secondAddress,
        }),
    });
  
    if(res.ok){
     const res1 = await fetch(`https://ecommerce-task-backend-five.vercel.app/user/id/${userId1}`);
      const data1 = await res1.json();
      setUser(data1.data);
      setFirstAddress(false);
    } else {
      alert("Failed to update address");
    }
    }
    catch(error){
      console.log(error.message);
    }
  };

  const handleSecondAddress=async()=>{
    try{
      const res= await fetch(`https://ecommerce-task-backend-five.vercel.app/user/change/${userId1}`,{
      method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          address: user.address,
          secondAddress: val2,
        }),
    });
  
    if(res.ok){
     const res1 = await fetch(`https://ecommerce-task-backend-five.vercel.app/user/id/${userId1}`);
      const data1 = await res1.json();
      setUser(data1.data);
      setSecondAddress(false);
    } else {
      alert("Failed to update address");
    }
    }
    catch(error){
      console.log(error.message);
    }
  };
 
   const order=data?.data;
   const navigate = useNavigate();
   
  if (loading) {
    return (
      <div className="min-h-screen bg-base-200">
        <Navbar />
        <div className="flex justify-center items-center h-96">
          <span className="loading loading-spinner loading-lg text-blue-500"></span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />

      <div className="bg-gradient-to-r from-purple-600 to-blue-600 py-6 px-4">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white text-center">
          My Profile
        </h1>
      </div>

      <div className="container mx-auto px-3 sm:px-4 md:px-6 py-4 sm:py-6 md:py-8">
        
        {user && (
          <div className="card bg-base-100 shadow-xl mb-6">
            <div className="card-body p-4 sm:p-6">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">
                User Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Name</p>
                  <p className="text-base sm:text-lg font-semibold">{user.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="text-base sm:text-lg font-semibold">{user.emailId}</p>
                </div>
                
                {
                  firstAddress==false? (
                    <div> 
                      <p className="text-sm text-gray-500">Address</p>
                      <p className="text-base sm:text-lg font-semibold">{user.address || "N/A"}</p>
                      <button onClick={()=>setFirstAddress(true)} className="btn btn-sm px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white mt-2">Edit</button>
                    </div>
                  ): (
                    <div>
                      <p className="text-sm text-gray-500">Address</p>
                      <input type="text" onChange={(e)=>setVal1(e.target.value)} className="input input-bordered w-full"></input>
                      <button onClick={()=>handleFirstAddress()} className="btn btn-sm px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white mt-2">Save</button>
                    </div>
                  )
                }

                {
                  secondAddress==false ? (
                    <div>
                      <p className="text-sm text-gray-500">Second Address</p>
                      <p className="text-base sm:text-lg font-semibold">{user.secondAddress || "N/A"}</p>
                      <button onClick={()=>setSecondAddress(true)} className="btn btn-sm px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white mt-2">Edit</button>
                    </div>
                  ) : (
                    <div>
                      <p className="text-sm text-gray-500">Second Address</p>
                      <input type="text" onChange={(e)=>setVal2(e.target.value)} className="input input-bordered w-full"></input>
                      <button onClick={()=>handleSecondAddress()} className="btn btn-sm px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white mt-2">Save</button>
                    </div>
                  )
                }
              </div>
            </div>
          </div>
        )}

        <div className="mb-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
            Order History ({order?order.length:""} orders)
          </h2>
        </div>

        {order ? (
          <div className="space-y-4 sm:space-y-6">
            {order.map((order1, index) => (
              <div key={index} className="card bg-base-100 shadow-xl">
                <div className="card-body p-4 sm:p-6">
                  
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-gray-800">
                        Order #{index + 1}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-500">
                        {new Date(order1.createdAt).toLocaleDateString('en-IN', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="divider my-2"></div>

                  <div className="mb-4">
                    <p className="text-sm sm:text-base text-gray-600">
                      <span className="font-bold">Delivery Address:</span> {order1?.address}
                    </p>
                  </div>

                  <div className="space-y-3 mb-4">
                    <h4 className="font-semibold text-gray-800">Items:</h4>
                    {order1.products.map((product, idx) => (
                      <div key={idx} className="flex justify-between items-center p-3 bg-base-200 rounded-lg">
                        <div className="flex-1">
                          <p className="text-sm sm:text-base font-semibold text-gray-800">
                            Product ID: {product.productId.name}
                          </p>
                          <div className="flex gap-4 text-xs sm:text-sm text-gray-600">
                            <span>Quantity: <span className="font-bold">{product.quantity}</span></span>
                            {product.size && (
                              <span>Size: <span className="font-bold">{product.size}</span></span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="divider my-2"></div>

                  <div className="flex justify-between items-center bg-gradient-to-r from-purple-50 to-blue-50 p-3 sm:p-4 rounded-lg">
                    <span className="text-base sm:text-lg font-bold text-gray-800">Total Amount:</span>
                    <span className="text-xl sm:text-2xl font-black text-purple-600">₹{order1.totalPrice}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body flex flex-col items-center justify-center py-12">
              <svg className="w-20 h-20 sm:w-24 sm:h-24 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-600 mb-2">No Orders Yet</h3>
              <p className="text-sm sm:text-base text-gray-500 mb-4">Start shopping to see your orders here!</p>
              <button onClick={() => navigate("/home")} className="btn btn-primary">
                Start Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;