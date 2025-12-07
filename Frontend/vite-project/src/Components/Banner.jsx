import React from "react";
import banner from "../../public/Banner.jpg"
function Banner() {

return(
    <>
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row my-10">
    <div className="w-full md:w-1/2  md: 12 mt:32">
    <div className="space-y-12">
      <h1 className=" mt-20 pt-10 text-4xl font-bold">
      Hello, welcome here to learn something <span className="text-pink-500">new everyday!!!</span>
      </h1>
      <p className="text-xl font-semibold">
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."
      </p>
      <label className="input validator">
  <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="currentColor"
    >
    <rect width="20" height="16" x="2" y="4" rx="2"></rect>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
    </g>
    </svg>
    <input type="email" placeholder="mail@site.com" required />
   </label>
      </div>
      <button className="btn mt-6 btn-secondary">Secondary</button>
    </div>
    <div className=" w-full md:w-1/2">
      <img src={banner} className=" ml-40 mr-10 mt-20 pt-30 w-100 h-80"  alt=""/>
    </div>
    
    </div>
    </>
);
}
export default Banner;