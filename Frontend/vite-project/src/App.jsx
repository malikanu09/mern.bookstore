import React from "react";
import Home from "./home/Home";
import { Navigate, Route, Routes } from "react-router-dom";
import Courses from "./courses/Courses";


import Login from "./components/Login";
import Signup from "./components/Signup";

import Contact from "./components/Contact";


import AuthProvider, { useAuth } from "./context/AuthProvider";


function App() {
  const [authUser, setAuthUser] = useAuth();
  console.log(authUser);
  return (
    <>
      <div className="dark:bg-slate-900 dark:text-white">
        <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/course" element={<Courses />} />
  <Route path="/signup" element={<Signup />} />
  <Route path="/contact" element={<Contact />} />
 
</Routes>
      </div>
      
    </>
  );
}

export default App;