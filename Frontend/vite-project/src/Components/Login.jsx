import React from "react";
import { Link } from "react-router-dom";

function Login() {
  return (
    <>
      <div>
        {/* Open the modal using document.getElementById('my_modal_1').showModal() */}

        <dialog id="my_modal_1" className="modal">
          <div className="modal-box">
            <Link to= "/"  className="btn btn-s btn-circle btn-ghost absolute right-2 top-2">
            x
            </Link>

            <div className="mt-4 space-y-2">
              <span>Email</span>
              <input
                type="email"
                placeholder="Enter your Email"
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
                Login
              </button>
              <p>
                Not registered? <br />
                <Link to ="/signup" className="text-blue-500 cursor-pointer">Signup</Link>
              </p>
            </div>

            <div className="modal-action mt-4">
              <form method="dialog">
                <button className="btn">Close</button>
              </form>
            </div>
          </div>
        </dialog>
      </div>
    </>
  );
}

export default Login;
