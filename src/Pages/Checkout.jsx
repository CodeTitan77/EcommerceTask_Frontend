import { useContext, useState, useEffect } from "react";
import { CardContext } from "../App";
import Navbar from "../Components/Navbar1";
import { useNavigate } from "react-router-dom";
import useFetch from "../Custom/useFetch";
import { toast } from 'react-toastify';

const Checkout = () => {
  const { cart, setCart } = useContext(CardContext);
  const user1 = JSON.parse(localStorage.getItem('user'));
  const { data: userData } = useFetch(`https://ecommerce-task-backend-five.vercel.app/user/id/${user1.data._id}`);

  const [address1, setAddress1] = useState("");

  useEffect(() => {
    if (userData?.data?.address?.length > 0) {
      setAddress1(JSON.stringify(userData.data.address[0]));
    }
  }, [userData]);

  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const totalPrice = cart.reduce((acc, curr) => acc + curr.quantity * curr.product.price, 0);

  const handleOrder = async () => {
    setLoading(true);

    const products = cart.map((obj) => ({
      productId: obj.product._id,
      quantity: obj.quantity,
      size: obj.size,
    }));

    try {
      const response = await fetch("https://ecommerce-task-backend-five.vercel.app/order/newOrder", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: user1.data._id,
          address: JSON.parse(address1),
          products: products,
          totalPrice: totalPrice,
        }),
      });

      const responseData = await response.json();

      if (response.ok) {
        setShowSuccess(true);
        setCart([]);
        localStorage.setItem('cart', JSON.stringify([]));

        toast.success('🎉 Order placed successfully!', { position: "top-center" });

        setTimeout(() => {
          setShowSuccess(false);
          navigate("/profile");
        }, 3000);
      } else {
        toast.error('Order failed: ' + responseData.message);
      }
    } catch (error) {
      toast.error('Error placing order! Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />

      <div className="bg-gradient-to-r from-green-600 to-blue-600 py-6 px-4">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white text-center">Checkout</h1>
      </div>

      <div className="container mx-auto px-3 sm:px-4 md:px-6 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="w-full lg:w-2/3">
            <div className="card bg-base-100 shadow-xl mb-6">
              <div className="card-body">
                <h2 className="text-xl sm:text-2xl font-bold mb-4">Delivery Address</h2>

                {userData?.data && (
                  <>
                    <p className="text-sm sm:text-base"><b>Name:</b> {userData.data.name}</p>
                    <p className="text-sm sm:text-base"><b>Email:</b> {userData.data.emailId}</p>

                    <div className="mt-4">
                      <h3 className="font-semibold text-sm sm:text-base mb-2">Choose Address</h3>

                      <select
                        value={address1}
                        onChange={(e) => setAddress1(e.target.value)}
                        className="select select-bordered w-full"
                      >
                        <option value="" disabled>Select an address</option>

                        {userData.data.address?.map((addrObj, index) => (
                          <option key={index} value={JSON.stringify(addrObj)}>
                            {addrObj.fullName} — {addrObj.fullAddress}, {addrObj.pincode} ({addrObj.phone})
                          </option>
                        ))}
                      </select>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <h2 className="text-xl sm:text-2xl font-bold mb-4">Order Items</h2>

                {cart.map((item, index) => (
                  <div key={index} className="p-3 rounded-lg bg-base-200 mb-3">
                    <div className="flex gap-4">
                      <img src={item.product.image} className="h-24 w-24 rounded-lg object-cover" alt="" />

                      <div>
                        <h3 className="font-bold">{item.product.name}</h3>
                        <p>Price: ₹{item.product.price}</p>
                        <p>Quantity: {item.quantity}</p>
                        {item.product.category[0] === "Clothing" && <p>Size: {item.size}</p>}
                        <p className="font-bold">Subtotal: ₹{item.quantity * item.product.price}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          <div className="w-full lg:w-1/3">
            <div className="card bg-base-100 shadow-xl sticky top-4 p-4">
              <h2 className="text-xl sm:text-2xl font-bold mb-4">Order Summary</h2>

              <div className="divider"></div>

              <div className="flex justify-between">
                <span>Total Items:</span>
                <span>{cart.length}</span>
              </div>

              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>₹{totalPrice}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping:</span>
                <span className="text-green-600">FREE</span>
              </div>

              <div className="divider"></div>

              <div className="flex justify-between font-bold text-lg">
                <span>Total:</span>
                <span className="text-green-600">₹{totalPrice}</span>
              </div>

              <button
                onClick={handleOrder}
                className="btn bg-green-500 hover:bg-green-600 text-white w-full mt-4"
              >
                {loading ? "Processing..." : "Place Order"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {showSuccess && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg text-center">
            <h3 className="text-xl font-bold mb-2">Order Placed Successfully!</h3>
            <p>Thank you for your purchase!</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;
