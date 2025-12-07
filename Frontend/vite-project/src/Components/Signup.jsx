import React from "react";
import Login from "./Login";  
import { Link } from "react-router-dom";

  


function Signup() {
  return (
    <>
      <div className="p-6 border rounded-lg w-96 mx-auto mt-10 shadow-md">
        <h3 className="font-bold text-lg mb-4">Signup</h3>

        <div className="mt-4 space-y-2">
          <span>Name</span>
          <input
            type="text"
            placeholder="Enter your fullName"
            className="w-full px-5 py-2 border rounded-md outline-none"
          />
        </div>

        <div className="mt-4 space-y-2">
          <span>Password</span>
          <input
            type="password"
            placeholder="Enter your password"
            className="w-full px-5 py-2 border rounded-md outline-none"
          />
        </div>

        <div className="flex justify-around mt-4 items-center">
          <button className="bg-pink-500 text-white rounded-md px-3 py-1 hover:bg-pink-700 duration-200">
            Signup
          </button>
          <p className="text-md">
          Have account?{" "} 
          <br />
            <button 
          
            className=" underline text-blue-500 cursor-pointer"
            onClick={()=>
            document.getElementById("my_modal_1").showModal()
            }
            >
            Login
            </button>{" "}
            <Login />
          </p>
        </div>

      </div>
    </>
  );
}

export default Signup;
