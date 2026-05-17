import React from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const closeModal = () => {
    const modal = document.getElementById("my_modal_1");
    if (modal) {
      modal.close(); 
    }
    navigate("/"); 
  };

  return (
    <div>
      {/* DHAYN DEIN: 'modal-open' class hata di hai */}
      <dialog id="my_modal_1" className="modal">
        <div className="modal-box relative">
          
         
          <button
            onClick={closeModal}
            className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
          >
            ✕
          </button>

          <h3 className="font-bold text-lg">Login</h3>
          <form method="dialog">
            <div className="mt-4 space-y-2">
              <span>Email</span>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-3 py-2 border rounded-md outline-none"
                required
              />
            </div>
            <div className="mt-4 space-y-2">
              <span>Password</span>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full px-3 py-2 border rounded-md outline-none"
                required
              />
            </div>
            <div className="flex justify-between mt-6 items-center">
              <button className="bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-700">
                Login
              </button>
              <p>
                Not registered?{" "}
                <span 
                  className="underline text-blue-500 cursor-pointer"
                  onClick={() => {
                    document.getElementById("my_modal_1").close();
                    navigate("/signup");
                  }}
                >
                  Signup
                </span>
              </p>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  );
}

export default Login;