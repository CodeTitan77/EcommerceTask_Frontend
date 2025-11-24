import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CardContext } from "../App";

export default function Navbar({ search, setSearch, handleSearch }) {
  const navigate = useNavigate();
  const { wish, cart } = useContext(CardContext);

  const inputHandler = (e) => {
    setSearch(e.target.value);
    handleSearch(e.target.value);
  };

  const handleWish = () => navigate("/wish");
  const handleCart = () => navigate("/cart");

  const logoutHandler = async () => {
    try {
      const res = await fetch("https://ecommerce-task-backend-five.vercel.app/logout", {
        method: "POST",
        credentials: "include",
      });
      if (res.ok) {
        navigate("/");
      } else {
        console.error("Logout failed:", res.status);
      }
    } catch (err) {
      console.error("Network or CORS error:", err);
    }
  };

  return (
    <div className="navbar bg-base-100 px-4 py-3 shadow-md flex justify-between items-center overflow-visible">
      {/* Left section: Logo + Search */}
      <div className="flex items-center gap-3 flex-1">
        <Link to="/home" className="btn btn-ghost text-xl normal-case">
          Shopify
        </Link>

        <div className="flex-1 max-w-[180px] sm:max-w-[220px] md:max-w-[260px]">
          <input
            onChange={inputHandler}
            value={search}
            type="text"
            placeholder="Search..."
            className="input input-bordered w-full input-sm"
          />
        </div>
      </div>

      {/* Right section: Icons + Profile */}
      <div className="flex-none flex items-center">
        {/* Wishlist Icon */}
        <div
          onClick={handleWish}
          className="btn btn-ghost btn-circle mr-2 hidden sm:flex"
        >
          <div className="indicator">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 21l-7.682-7.682a4.5 4.5 0 010-6.364z"
              />
            </svg>
            <span className="badge badge-sm indicator-item">
              {wish ? wish.length : 0}
            </span>
          </div>
        </div>

        {/* Cart Icon */}
        <div
          onClick={handleCart}
          className="dropdown dropdown-end mr-2 hidden sm:flex"
        >
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
            <div className="indicator">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              <span className="badge badge-sm indicator-item">
                {cart ? cart.length : 0}
              </span>
            </div>
          </div>
        </div>

        {/* Profile Dropdown */}
        <div className="dropdown dropdown-end hidden sm:flex">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-circle avatar"
          >
            <div className="w-10 rounded-full">
              <img
                alt="Avatar"
                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              />
            </div>
          </div>

          {/* ✅ Fixed styling for Logout + Profile */}
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[50] mt-3 w-52 p-2 shadow"
          >
            <li>
              <Link to="/profile" className="font-normal text-base">
                Profile
              </Link>
            </li>
            <li>
              <button
                onClick={logoutHandler}
                className="w-full text-left px-3 py-2 rounded-md hover:bg-base-200 transition-colors font-normal text-base"
              >
                Logout
              </button>
            </li>
          </ul>
        </div>

        {/* Mobile Menu */}
        <div className="dropdown dropdown-end sm:hidden">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </div>

          {/* Same styling for mobile dropdown */}
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[50] mt-3 w-52 p-2 shadow"
          >
            <li>
              <Link to="/profile" className="font-normal text-base">
                Profile
              </Link>
            </li>
            <li>
              <Link to="/wish" className="font-normal text-base">
                Wishlist
              </Link>
            </li>
             <li>
              <Link to="/cart" className="font-normal text-base">
                 Cart
              </Link>
            </li>
            <li>
              <button
                onClick={logoutHandler}
                className="w-full text-left px-3 py-2 rounded-md hover:bg-base-200 transition-colors font-normal text-base"
              >
                Logout
              </button>
            </li>
          </ul>
          
        </div>
      </div>
    </div>
  );
}
