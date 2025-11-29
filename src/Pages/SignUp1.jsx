import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CardContext } from '../App';
import { toast } from 'react-toastify';

const SignUp = () => {
  const [login, setLogin] = useState(false);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  const [fullName, setFullName] = useState("");
  const [fullAddress, setFullAddress] = useState("");
  const [pincode, setPincode] = useState("");
  const [phone, setPhone] = useState("");

  const [error, setError] = useState("");

  const { user, setUser } = useContext(CardContext);

  const loginHandle = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("https://ecommerce-task-backend-five.vercel.app/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          emailId: email,
          password
        })
      });

      if (res.ok) {
        const nUser = await fetch(`https://ecommerce-task-backend-five.vercel.app/user/${email}`);
        const data = await nUser.json();
        if (data) {
          setUser(data);
          localStorage.setItem('user', JSON.stringify(data));
        }

        toast.success('Login successful! Welcome back!');
        navigate("/home");
      } else {
        toast.error('Invalid credentials. Please try again.');
        setError("Invalid credentials. Please try again.");
      }

    } catch (error) {
      toast.error('Login failed. Please try again.');
      setError("Login failed. Please try again.");
    }
  };


  const signUpHandle = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("https://ecommerce-task-backend-five.vercel.app/signUp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          emailId: email,
          password,
          name,

        
          address: {
            fullName,
            fullAddress,
            pincode,
            phone
          }
        })
      });

      if (res.ok) {
        const nUser = await fetch(`https://ecommerce-task-backend-five.vercel.app/user/${email}`);
        const data = await nUser.json();
        setUser(data);
        localStorage.setItem('user', JSON.stringify(data));

        toast.success('Account created successfully! Welcome!');
        navigate("/home");
      } else {
        const errorData = await res.json();
        toast.error(errorData.message || "Sign up failed.");
        setError(errorData.message || "Sign up failed.");
      }

    } catch (error) {
      toast.error("Sign up failed. Please try again.");
      setError("Sign up failed. Please try again.");
    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 p-4">
      <div className="card w-full max-w-md bg-base-100 shadow-2xl border border-base-300">
        <div className="card-body">
          
          <h1 className="text-primary font-bold text-center text-3xl mb-2">
            Welcome to Shopify
          </h1>

          <h2 className="text-center text-2xl font-semibold mb-6">
            {login ? 'Login to Your Account' : 'Create New Account'}
          </h2>

          {error && (
            <div className="alert alert-error mb-4">
              <span className="text-sm">{error}</span>
            </div>
          )}

          {!login ? (

            <form className="space-y-4">

              <div className="form-control">
                <label className="label"><span className="label-text">Username</span></label>
                <input type="text" placeholder="Enter username"
                  value={name} onChange={(e) => setName(e.target.value)}
                  className="input input-bordered w-full" required />
              </div>

              <div className="form-control">
                <label className="label"><span className="label-text">Email</span></label>
                <input type="email" placeholder="Enter email"
                  value={email} onChange={(e) => setEmail(e.target.value)}
                  className="input input-bordered w-full" required />
              </div>

              <div className="form-control">
                <label className="label"><span className="label-text">Password</span></label>
                <input type="password" placeholder="Enter password"
                  value={password} onChange={(e) => setPassword(e.target.value)}
                  className="input input-bordered w-full" required />
              </div>

             
              <div className="form-control">
                <label className="label"><span className="label-text">Full Name (Shipping)</span></label>
                <input type="text" placeholder="Full Name"
                  value={fullName} onChange={(e) => setFullName(e.target.value)}
                  className="input input-bordered w-full" required />
              </div>

              <div className="form-control">
                <label className="label"><span className="label-text">Full Address</span></label>
                <input type="text" placeholder="House No, Street, Area"
                  value={fullAddress} onChange={(e) => setFullAddress(e.target.value)}
                  className="input input-bordered w-full" required />
              </div>

              <div className="form-control">
                <label className="label"><span className="label-text">Pincode</span></label>
                <input type="text" placeholder="Enter pincode"
                  value={pincode} onChange={(e) => setPincode(e.target.value)}
                  className="input input-bordered w-full" required />
              </div>

              <div className="form-control">
                <label className="label"><span className="label-text">Phone Number</span></label>
                <input type="text" placeholder="Enter phone number"
                  value={phone} onChange={(e) => setPhone(e.target.value)}
                  className="input input-bordered w-full" required />
              </div>

              <button onClick={signUpHandle} className="btn w-full bg-blue-500 hover:bg-blue-600 text-white">
                Sign Up
              </button>

              <div className="divider">OR</div>

              <p className="text-sm text-center">
                Already have an account?{" "}
                <span className="text-primary font-semibold cursor-pointer" onClick={() => { setLogin(true); setError(""); }}>
                  Login here
                </span>
              </p>
            </form>

          ) : (

            <form className="space-y-4">
              
              <div className="form-control">
                <label className="label"><span className="label-text">Email</span></label>
                <input type="email" placeholder="Enter email"
                  value={email} onChange={(e) => setEmail(e.target.value)}
                  className="input input-bordered w-full" required />
              </div>

              <div className="form-control">
                <label className="label"><span className="label-text">Password</span></label>
                <input type="password" placeholder="Enter password"
                  value={password} onChange={(e) => setPassword(e.target.value)}
                  className="input input-bordered w-full" required />
              </div>

              <button onClick={loginHandle} className="btn w-full bg-blue-500 hover:bg-blue-600 text-white">
                Login
              </button>

              <div className="divider">OR</div>

              <p className="text-sm text-center">
                New to Shopify?{" "}
                <span className="text-primary font-semibold cursor-pointer" onClick={() => { setLogin(false); setError(""); }}>
                  Create account
                </span>
              </p>

            </form>
          )}

        </div>
      </div>
    </div>
  );
};

export default SignUp;
