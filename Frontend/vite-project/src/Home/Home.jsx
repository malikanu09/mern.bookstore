import React from "react"
import Navbar from "../Components/Navbar";
import Login from "../components/Login";
import Banner from "../Components/Banner";
import Freebook from "../Components/Freebook";
import Footer from "../components/Footer";




function Home() {
    return (
        <>
   <Navbar />
   <Login  />
   <Banner />
   <Freebook />
   <Footer />
   </>
    );
}
export default Home;