import { useContext, useState, useEffect } from "react";
import { CardContext } from "../App";
import Navbar from "../Components/Navbar1";
import { useNavigate } from "react-router-dom";
import useFetch from "../Custom/useFetch";

const Checkout = () => {
  const { cart, setCart } = useContext(CardContext);
  const user1 = JSON.parse(localStorage.getItem('user'));
  const {data: userData} = useFetch(`https://ecommerce-task-backend-five.vercel.app/user/id/${user1.data._id}`);
  const [address1, setAddress1] = useState("");

  useEffect(() => {
    if (userData && userData.data) {
      setAddress1(userData.data.address || "");
    }
  }, [userData]);

  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const totalPrice = cart.length > 0 
    ? cart.reduce((acc, curr) => acc + curr.quantity * curr.product.price, 0) 
    : 0;

  const handleOrder = async () => {
    setLoading(true);
    
    const products = cart.map((obj) => {
      return {
        productId: obj.product._id,
        quantity: obj.quantity,
        size: obj.size,
      };
    });

    try {
      const response = await fetch("https://ecommerce-task-backend-five.vercel.app/order/newOrder", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: user1.data._id,
          address:address1,
          products: products,
          totalPrice: totalPrice,
        }),
      });

      const responseData = await response.json();

      if (response.ok) {
        setShowSuccess(true);
        setCart([]);
        localStorage.setItem('cart', JSON.stringify([]));
        
        setTimeout(() => {
          setShowSuccess(false);
          navigate("/profile");
        }, 3000);
      } else {
        alert("Order failed: " + responseData.message);
      }
    } catch (error) {
      console.log(error.message);
      alert("Error placing order!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />

      <div className="bg-gradient-to-r from-green-600 to-blue-600 py-6 px-4">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white text-center">
          Checkout
        </h1>
      </div>

      <div className="container mx-auto px-3 sm:px-4 md:px-6 py-4 sm:py-6 md:py-8">
        <div className="flex flex-col lg:flex-row gap-4 md:gap-6">
          
          <div className="w-full lg:w-2/3">
            <div className="card bg-base-100 shadow-xl mb-6">
              <div className="card-body p-4 sm:p-6">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">
                  Delivery Address
                </h2>
                {userData && userData.data && (  
                  <div className="space-y-4">
                    <p className="text-sm sm:text-base"><span className="font-bold">Name:</span> {userData.data.name}</p>
                    <p className="text-sm sm:text-base"><span className="font-bold">Email:</span> {userData.data.emailId}</p>
                    
                    <div className="mb-4 sm:mb-6">
                      <h3 className="font-semibold text-sm sm:text-base mb-2">Choose Address</h3>
                      <div className="space-y-2">
                        
                        <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-base-200">
                          <input
                            type="radio"
                            name="address"
                            value={userData.data.address}
                            onChange={(e) => setAddress1(e.target.value)}
                            checked={address1 === userData.data.address}
                            className="radio radio-primary"
                          />
                          <span className="text-sm sm:text-base">{userData.data.address}</span>
                        </label>

                        {userData.data.secondAddress && (
                          <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-base-200">
                            <input
                              type="radio"
                              name="address"
                              value={userData.data.secondAddress}
                              onChange={(e) => setAddress1(e.target.value)}
                              checked={address1 === userData.data.secondAddress}
                              className="radio radio-primary"
                            />
                            <span className="text-sm sm:text-base">{userData.data.secondAddress}</span>
                          </label>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="card bg-base-100 shadow-xl">
              <div className="card-body p-4 sm:p-6">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">
                  Order Items
                </h2>
                <div className="space-y-4">
                  {cart.map((item, index) => (
                    <div key={index} className="flex flex-col sm:flex-row gap-4 p-3 sm:p-4 bg-base-200 rounded-lg">
                      <figure className="w-full sm:w-24 md:w-32 h-24 md:h-32 flex-shrink-0 overflow-hidden rounded-lg">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </figure>

                      <div className="flex-1 space-y-1">
                        <h3 className="text-base sm:text-lg font-bold text-gray-800">
                          {item.product.name}
                        </h3>
                        <p className="text-sm sm:text-base text-gray-600">
                          Price: <span className="font-bold text-blue-600">₹{item.product.price}</span>
                        </p>
                        <p className="text-sm sm:text-base text-gray-600">
                          Quantity: <span className="font-bold">{item.quantity}</span>
                        </p>
                        {item.product.category[0] === 'Clothing' && (
                          <p className="text-sm sm:text-base text-gray-600">
                            Size: <span className="font-bold">{item.size}</span>
                          </p>
                        )}
                        <p className="text-sm sm:text-base font-bold text-gray-800">
                          Subtotal: ₹{item.quantity * item.product.price}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/3">
            <div className="card bg-base-100 shadow-xl sticky top-4">
              <div className="card-body p-4 sm:p-6">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">
                  Order Summary
                </h2>

                <div className="divider my-2"></div>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm sm:text-base">
                    <span className="text-gray-600">Total Items:</span>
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

                  <div className="flex justify-between text-sm sm:text-base">
                    <span className="text-gray-600">Tax:</span>
                    <span className="font-semibold">₹0</span>
                  </div>
                </div>

                <div className="divider my-2"></div>

                <div className="flex justify-between items-center bg-gradient-to-r from-green-50 to-blue-50 p-3 sm:p-4 rounded-lg mb-4">
                  <span className="text-lg sm:text-xl font-bold text-gray-800">Total:</span>
                  <span className="text-2xl sm:text-3xl font-black text-green-600">₹{totalPrice}</span>
                </div>

                <button 
                  onClick={handleOrder}
                  disabled={loading}
                  className="btn bg-green-500 hover:bg-green-600 text-white w-full text-base sm:text-lg gap-2"
                >
                  {loading ? (
                    <>
                      <span className="loading loading-spinner"></span>
                      Processing...
                    </>
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Place Order
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showSuccess && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl">
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-green-100 mb-4">
                <svg className="h-10 w-10 sm:h-12 sm:w-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Order Placed Successfully!</h3>
              <p className="text-sm sm:text-base text-gray-600 mb-4">Thank you for your purchase. Your order has been confirmed.</p>
              <div className="text-4xl">🎉</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;