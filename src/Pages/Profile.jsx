import { useState, useEffect } from "react";
import Navbar from "../Components/Navbar1";
import { useNavigate } from "react-router-dom";
import useFetch from "../Custom/useFetch";

const Profile = () => {
  const userId1 = JSON.parse(localStorage.getItem("user")).data._id;

  const [user, setUser] = useState(null);

  const [fullName, setFullName] = useState("");
  const [fullAddress, setFullAddress] = useState("");
  const [pincode, setPincode] = useState("");
  const [phone, setPhone] = useState("");

  const [editAddressId, setEditAddressId] = useState(null);
  const [editFullName, setEditFullName] = useState("");
  const [editFullAddress, setEditFullAddress] = useState("");
  const [editPincode, setEditPincode] = useState("");
  const [editPhone, setEditPhone] = useState("");

  const { loading, data } = useFetch(
    `https://ecommerce-task-backend-five.vercel.app/order/${userId1}`
  );

  useEffect(() => {
    const fetchUser = async () => {
      const res = await fetch(
        `https://ecommerce-task-backend-five.vercel.app/user/id/${userId1}`
      );
      const data1 = await res.json();
      setUser(data1.data);
    };
    fetchUser();
  }, []);

  const navigate = useNavigate();

  const addAddressHandler = async () => {
    if (!fullName || !fullAddress || !pincode || !phone) return alert("Fill all fields!");

    const newAddressObj = { fullName, fullAddress, pincode, phone };

    const res = await fetch(
      `https://ecommerce-task-backend-five.vercel.app/user/${userId1}/address`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newAddressObj),
      }
    );

    if (res.ok) {
      const refreshed = await fetch(
        `https://ecommerce-task-backend-five.vercel.app/user/id/${userId1}`
      );
      const data = await refreshed.json();
      setUser(data.data);
      setFullName("");
      setFullAddress("");
      setPincode("");
      setPhone("");
    }
  };

  const deleteAddressHandler = async (addressId) => {
    const res = await fetch(
      `https://ecommerce-task-backend-five.vercel.app/user/${userId1}/address/${addressId}`,
      { method: "DELETE" }
    );

    if (res.ok) {
      const refreshed = await fetch(
        `https://ecommerce-task-backend-five.vercel.app/user/id/${userId1}`
      );
      const data = await refreshed.json();
      setUser(data.data);
    }
  };

  const startEditAddress = (addr) => {
    setEditAddressId(addr._id);
    setEditFullName(addr.fullName || "");
    setEditFullAddress(addr.fullAddress || "");
    setEditPincode(addr.pincode || "");
    setEditPhone(addr.phone || "");
  };

  const saveEditAddressHandler = async () => {
    if (!editFullName || !editFullAddress || !editPincode || !editPhone) {
      return alert("Fill all fields!");
    }

    const updatedAddressObject = {
      _id: editAddressId,
      fullName: editFullName,
      fullAddress: editFullAddress,
      pincode: editPincode,
      phone: editPhone,
    };

    const res = await fetch(
      `https://ecommerce-task-backend-five.vercel.app/user/${userId1}/address/${editAddressId}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ updatedAddressObject }),
      }
    );

    if (res.ok) {
      const refreshed = await fetch(
        `https://ecommerce-task-backend-five.vercel.app/user/id/${userId1}`
      );
      const data = await refreshed.json();
      setUser(data.data);
      setEditAddressId(null);
      setEditFullName("");
      setEditFullAddress("");
      setEditPincode("");
      setEditPhone("");
    }
  };

  const cancelEditAddressHandler = () => {
    setEditAddressId(null);
    setEditFullName("");
    setEditFullAddress("");
    setEditPincode("");
    setEditPhone("");
  };

  const order = data?.data
    ? [...data.data].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    : null;

  if (!user) {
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
        <h1 className="text-3xl font-bold text-white text-center">My Profile</h1>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="card bg-base-100 shadow-xl mb-6">
          <div className="card-body">
            <h2 className="text-2xl font-bold mb-4">User Information</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-sm text-gray-500">Name</p>
                <p className="text-lg font-semibold">{user.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="text-lg font-semibold">{user.emailId}</p>
              </div>
            </div>

            <h2 className="text-xl font-bold mb-3">Add New Address</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <input type="text" placeholder="Full Name" className="input input-bordered w-full" value={fullName} onChange={(e) => setFullName(e.target.value)} />
              <input type="number" placeholder="Pincode" className="input input-bordered w-full" value={pincode} onChange={(e) => setPincode(e.target.value)} />
              <input type="number" placeholder="Phone Number" className="input input-bordered w-full" value={phone} onChange={(e) => setPhone(e.target.value)} />
              <input type="text" placeholder="Full Address" className="input input-bordered w-full" value={fullAddress} onChange={(e) => setFullAddress(e.target.value)} />
            </div>

            <button onClick={addAddressHandler} className="btn bg-green-500 hover:bg-green-600 text-white">
              Add Address
            </button>

            <h2 className="text-xl font-bold mt-8 mb-3">Saved Addresses</h2>

            {user.address.length === 0 && <p className="text-gray-500">No addresses added</p>}

            <div className="space-y-3">
              {user.address.map((addr) => (
                <div key={addr._id} className="p-4 border rounded-lg bg-base-200 flex flex-col gap-3">
                  {editAddressId === addr._id ? (
                    <div className="space-y-2">
                      <input type="text" placeholder="Full Name" className="input input-bordered w-full" value={editFullName} onChange={(e) => setEditFullName(e.target.value)} />
                                            <input type="text" placeholder="Full Address" className="input input-bordered w-full" value={editFullAddress} onChange={(e) => setEditFullAddress(e.target.value)} />
                      <input type="number" placeholder="Pincode" className="input input-bordered w-full" value={editPincode} onChange={(e) => setEditPincode(e.target.value)} />
                      <input type="number" placeholder="Phone Number" className="input input-bordered w-full" value={editPhone} onChange={(e) => setEditPhone(e.target.value)} />

                      <div className="flex gap-2 justify-end mx-auto ">
                        <button className="btn btn-sm btn-success" onClick={saveEditAddressHandler}>Save</button>
                        <button className="btn btn-sm btn-success" onClick={cancelEditAddressHandler}>Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div>
                        <p className="font-bold">{addr.fullName}</p>
                        <p>{addr.fullAddress}</p>
                        <p>Pincode: {addr.pincode}</p>
                        <p>Phone: {addr.phone}</p>
                      </div>
                      <div className="flex gap-2 justify-end">
                        <button className="btn btn-sm btn-outline" onClick={() => startEditAddress(addr)}>Edit</button>
                        <button className="btn btn-error btn-sm" onClick={() => deleteAddressHandler(addr._id)}>Delete</button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-4">
          <h2 className="text-3xl font-bold text-gray-800">
            Order History ({order ? order.length : "0"} orders)
          </h2>
        </div>

        {order ? (
          <div className="space-y-6">
            {order.map((order1, index) => (
              <div key={index} className="card bg-base-100 shadow-xl">
                <div className="card-body">
                  <h3 className="text-xl font-bold">Order #{index + 1}</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    {new Date(order1.createdAt).toLocaleString()}
                  </p>
                  {(() => {
                    const found = user.address.find((a) => a._id === order1.address);
                    if (!found) {
                      return <p className="mb-3 text-red-500"><b>Delivery Address:</b> Not Found</p>;
                    }
                    return (
                      <div className="mb-3">
                        <b>Delivery Address:</b>
                        <p>{found.fullAddress}</p>
                        <p>Pincode: {found.pincode}</p>
                        <p>Phone: {found.phone}</p>
                      </div>
                    );
                  })()}
                  <h4 className="font-semibold mb-2">Items:</h4>
                  {order1.products.map((product, idx) => (
                    <div key={idx} className="p-3 bg-base-200 rounded-lg mb-2">
                      <p><b>{product.productId?.name}</b></p>
                      <p>Qty: {product.quantity}</p>
                      {product.size && <p>Size: {product.size}</p>}
                    </div>
                  ))}
                  <div className="text-xl font-bold mt-3">
                    Total: ₹{order1.totalPrice}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default Profile;

