import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CardContext } from '../App';


const SignUp = () => {
  const [login, setLogin] = useState(false);
  const navigate=useNavigate();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const {user,setUser}=useContext(CardContext);



  const loginHandle=async(e)=>{

    try{
      e.preventDefault();
       const res= await fetch("https://ecommerce-task-backend-five.vercel.app/login",{
        method:"POST",
         headers: {
        "Content-Type": "application/json"
      },
       credentials: "include", 
      body:JSON.stringify({
         emailId:email,
         password

      })
       })
       if(res.ok){
        const nUser= await fetch(`https://ecommerce-task-backend-five.vercel.app/user/${email}`);
        const data=await nUser.json();
        if(data){
          setUser(data);
           localStorage.setItem('user',JSON.stringify(data));
        }
        
        console.log("Login Successful");
        navigate("/home")


       }


    }
    catch(error){
      console.log("error occured ",error);

    }
  

  }
  const signUpHandle=async(e)=>{
    try{
      e.preventDefault();
      const res= await fetch("https://ecommerce-task-backend-five.vercel.app/signUp",{
        method:"POST",
         headers: {
        "Content-Type": "application/json"
      },
       credentials: "include", 
      body:JSON.stringify({
         emailId:email,
         password,
         name,
         address

      })

      })
       if(res.ok){
         const nUser= await fetch(`https://ecommerce-task-backend-five.vercel.app/user/${email}`);
       const data=await nUser.json();
        setUser(data);
        // console.log("user",user);
        console.log("Login Successful");
        navigate("/home")
       }


    }
    catch(error){
      console.log("error while signingup",error);
    }

    
  }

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

          {!login ? (
           
            <form className="space-y-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Username</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter username"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="input input-bordered w-full mt-1"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Email</span>
                </label>
                <input
                  type="email"
                  placeholder="Enter email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="input input-bordered w-full mt-1"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Password</span>
                </label>
                <input
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="input input-bordered w-full mt-1"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Address</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter your address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                  className="input input-bordered w-full mt-1"
                />
              </div>

              
              <button  onClick={(e)=>signUpHandle(e)}  className="btn w-full mt-4 bg-blue-500 hover:bg-blue-600 text-white">
                Sign Up
              </button>

              <div className="divider">OR</div>

              <p className="text-sm text-center">
                Already have an account?{' '}
                <span
                  className="text-primary font-semibold cursor-pointer hover:underline"
                  onClick={() => setLogin(true)}
                >
                  Login here
                </span>
              </p>
            </form>
          ) : (
            
            <form className="space-y-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Email</span>
                </label>
                <input
                  type="email"
                  placeholder="Enter email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="input input-bordered w-full mt-1"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Password</span>
                </label>
                <input
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="input input-bordered w-full mt-1"
                />
              </div>

             
              <button onClick={(e)=>loginHandle(e)} className="btn w-full mt-4 bg-blue-500 hover:bg-blue-600 text-white">
                Login
              </button>

              <div className="divider">OR</div>

              <p className="text-sm text-center">
                New to Shopify?{' '}
                <span
                  className="text-primary font-semibold cursor-pointer hover:underline"
                  onClick={() => setLogin(false)}
                >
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
