import React from "react";
import "../App.css";

import Header from "../component/Header";
import Hero from "../component/Hero";
import Cart from "../component/Cart";

const LandingPage = () => {
  return (
    <div className="Container">
      <div className="Comp-holder">
        <Header />
        <Hero />
        <Cart />
      </div>
    </div>
  );
};

export default LandingPage;
