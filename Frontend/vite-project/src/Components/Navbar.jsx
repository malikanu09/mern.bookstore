import React from "react";
import Login from "../Components/Login";   // if file is Login.jsx or Login.js

import { useState, useEffect } from "react";

function Navbar() {
  const [theme, setTheme] = useState
  (localStorage.getItem("theme") ? localStorage.getItem("theme") :"light"
  );
  const element = document.documentElement;
   useEffect(()=> {
    if(theme === "dark") {
      element.classList.add("dark");
      localStorage.setItem("theme", "dark")
      document.body.classList.add("dark");
    }
  else{
    element.classList.remove("dark");
    localStorage.setItem("theme", "light");
    document.body.classList.remove("dark");
  }  

  }, [theme]);

  const [sticky, setSticky] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setSticky(true);
      } else {
        setSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navItems = (
    <>
      <li>
      <a href="/">Home</a>
      </li>
      <li>
      <a href="/Course">Course</a>
      </li>
      <li><a>Contact</a></li>
      <li><a>About</a></li>
    </>
  );

  return (
    <>
      <div
        className={`max-w-screen-xl mx-auto flex items-center justify-between px-4 py-3 fixed top-0 left-0 right-0 ${
          sticky
            ? "sticky-navbar shadow-md bg-base-200 duration-400 transition-all ease-in-out"
            : ""
        }`}
      >
        {/* LEFT SIDE */}
        <div className="navbar-start flex items-center gap-4">
          {/* Mobile Menu */}
          <div className="dropdown lg:hidden">
            <div tabIndex={0} role="button" className="btn btn-ghost">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none"
                viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16" />
              </svg>
            </div>

            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
              {navItems}
            </ul>
          </div>

          {/* Logo */}
          <a className="text-2xl font-bold cursor-pointer">BookStore</a>
        </div>

        {/* CENTER MENU (Desktop) */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            {navItems}
          </ul>
        </div>

        {/* RIGHT SIDE */}
        <div className="navbar-end flex items-center gap-4">

          {/* Search */}
          <div className="hidden md:block">
            <label className="input flex items-center gap-2">
              <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5" fill="none" stroke="currentColor">
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.3-4.3"></path>
                </g>
              </svg>
              <input type="search" required placeholder="Search" />
            </label>
          </div>

          {/* Dark / Light Toggle */}
          <label className="swap swap-rotate">
            <input type="checkbox" className="theme-controller" value="synthwave" />

            {/* Sun Icon */}
            <svg className="swap-off h-8 w-8 fill-current" xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              onClick={()=>setTheme(theme==="dark"?"light":"dark")}
              >
              <path d="M5.64,17l-.71.71a1,1,0,0,0,1.41,1.41l.71-.71A1,1,0,0,0,5.64,17Z..." />
            </svg>

            {/* Moon Icon */}
            <svg className="swap-on h-8 w-8 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
             onClick={() => setTheme(theme === "dark" ? "light": "dark")}
             >
          
              <path d="M21.64 13a1 1 0 0 0-1.05-.14 8 8 0 1 1-8.45-10.83 1 1 0 0 0-.57-1.91A10 10 0 1 0 22 14.05a1 1 0 0 0-.36-1.05z"/>
            </svg>
          </label>

          {/* Login */}
          <a className="bg-black text-white px-4 py-2 rounded-md hover:bg-slate-800 duration-300 cursor-pointer"
            onClick={() => document.getElementById("my_modal_1").showModal()} 
            >
            Login
          </a>
          <Login />
        </div>

      </div>   

    </>
  );
}

export default Navbar;
