import React from "react";
import Cards from "./Cards";
import list from "../data/list.json";
import { Link } from "react-router-dom";


function Course() {
  return (
    <>
<div className="mx-w-screen-2xl container mx-auto md:px-20 px-4">
<div className="mt-28 items-center justify-center text-center">
<h1 className="text-2xl md:text-4xl">
We're delighted to have you{" "}
<span className="text-pink-500"> Here! :)</span>
</h1>
<p className="mt-12">
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
</p>
<Link to="/">
<button className="bg-pink-500 text-white px-6 py-2 rounded-md hover:bg-pink-700 duration-300">
Back
</button>
</Link>
</div>

<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">{
   list.map((item)=> (
    <Cards key={item.id} item={item} />

   ))
}
</div>
</div>
    </>

  ) 
  }

export default Course;