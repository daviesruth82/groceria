import React from "react";
import "./styles/Header.css";
import Button from "../component/Button";
// import Vector from "../assets/Vector.png";
import goceria from "../assets/goceria.png";
import { IoCartOutline } from "react-icons/io5";
import { useNavigate, NavLink } from "react-router-dom";
import { useState } from "react";

const Header = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || [],
  );

  return (
    <header>
      <div className="header-container">
        <div className="right-nav">
          <img src={goceria} alt="logo"></img>
          <div className="holder">
            <NavLink to="/" style={{ textDecoration: "none", color: "#000" }}>
              <nav>Home</nav>
            </NavLink>
            <Button text="stores" className="store" />
          </div>
          <div className="input-holder">
            <input type="text" placeholder="search for food items" />
            <Button text="search" className="search" />
          </div>
        </div>

        <div className="holder">
          <div className="cart-count">
            <IoCartOutline
              style={{ fontSize: "30px", color: "#02b928" }}
              onClick={() => navigate(`/cart`)}
            />
            <span className="cart-length">{cart.length}</span>
          </div>

          <Button
            text="Register"
            className="reg"
            onClick={() => navigate(`/Signup/`)}
          />

          <Button text="Login" onClick={() => navigate(`/login/`)} />
        </div>
      </div>
    </header>
  );
};

export default Header;
