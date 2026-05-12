import React, { useState } from "react";
import "./styles/Hero.css";
import gardener from "../assets/gardener.png";
import { useEffect } from "react";

const Hero = () => {
  const setChangeValue = ["buy", "sell", "swap"];
  const [change, setChange] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setChange((prev) => (prev + 1) % setChangeValue.length);
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="Hero-container">
      <section className="Hero-component">
        <article className="Hero-right">
          <div className="Hero-right-text">
            <h3>We {setChangeValue[change]} good products</h3>
            <p>Start shopping from the finest selection of fresh products</p>
          </div>
        </article>
        <article className="Hero-left">
          <img src="https://i.postimg.cc/kXNZ6dDk/gardener.png" alt="img" />
        </article>
      </section>
    </div>
  );
};

export default Hero;
