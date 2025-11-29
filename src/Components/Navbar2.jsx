import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CardContext } from "../App";

export default function Navbar2({ search, setSearch, handleSearch }) {
  const navigate = useNavigate();
  const { wish, cart } = useContext(CardContext);

  const inputHandler = (e) => {
    setSearch(e.target.value);
    handleSearch(e.target.value);
  };

  const handleWish = () => navigate("/wish");
  const handleCart = () => navigate("/cart");

  return (
    <div className="navbar bg-base-100 px-4 py-3 shadow-md flex justify-between items-center overflow-visible">
      <div className="flex items-center gap-3 flex-1">
        <Link to="/home" className="btn btn-ghost text-xl normal-case">
          Shopify
        </Link>

        {/* Search ALWAYS visible here */}
        <div className="flex-1 max-w-[180px] sm:max-w-[220px] md:max-w-[260px]">
          <input
            onChange={inputHandler}
            value={search}
            type="text"
            placeholder="Search products..."
            className="input input-bordered w-full input-sm"
          />
        </div>
      </div>

      <div className="flex-none flex items-center">
        
        {/* Wishlist */}
        <div
          onClick={handleWish}
          className="btn btn-ghost btn-circle mr-2 hidden sm:flex"
        >
          <div className="indicator">
            <svg xmlns="http://www.w3.org/2000/svg" 
              className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 21l-7.682-7.682a4.5 4.5 0 010-6.364z"/>
            </svg>
            <span className="badge badge-sm indicator-item">
              {wish ? wish.length : 0}
            </span>
          </div>
        </div>

        {/* Cart */}
        <div
          onClick={handleCart}
          className="dropdown dropdown-end mr-2 hidden sm:flex"
        >
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
            <div className="indicator">
              <svg xmlns="http://www.w3.org/2000/svg" 
                className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
              <span className="badge badge-sm indicator-item">
                {cart ? cart.length : 0}
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
