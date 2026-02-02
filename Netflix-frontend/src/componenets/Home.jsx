import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Landingpage from "./Landingpage";
import AccountDropdown from "./AccountDropdown";

function Home() {
  return (
    <div className="w-full bg-black">
      <div className="w-[95%] justify-self-center bg-black relative">
        <Navbar />
        <Landingpage />
        <Footer />
      </div>
    </div>
  );
}

export default Home;
