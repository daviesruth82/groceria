import React from "react";
import "../component/styles/Addcart.css";
import Button from "../component/Button";
import { useState, useReducer } from "react";

const Add = () => {
  const counter = (state, action) => {
    switch (action.type) {
      case "INCREMENT":
        return state + 1;
      case "DECREMENT":
        return state - 1;
      default:
        return state;
    }
  };

  const [state, dispatch] = useReducer(counter, 0);
  return (
    <div className="addcart-container">
      <div className="addcart-holder">
        <div className="cart_head">
          <h4>Your Cart (1 item)</h4>
        </div>
        <div className="cart_nav">
          <ul>
            <li>Product</li>
            <li>Unit Price</li>
            <li>Total</li>
            <li>Remove</li>
          </ul>
        </div>
        <div className="cart-comps">
          <div className="cart-up ">
            <div className="up-con">
              <img
                src="https://media.post.rvohealth.io/wp-content/uploads/2023/09/whole-and-halved-raw-african-yam-732x549-thumbnail.jpg"
                alt=""
              />
              <div className="up-left">
                <p> Yam-Grade B</p>
                <p>
                  <span>500kg</span>
                </p>
              </div>
            </div>
          </div>
          <div className="cart-down">
            <p className="quantity">Quantity</p>
            <article className="down-right">
              <div className="boxes">
                <button
                  className="btn"
                  onClick={() =>
                    dispatch({
                      type: "DECREMENT",
                    })
                  }
                >
                  -
                </button>
                {state}

                <button
                  className="btn"
                  onClick={() =>
                    dispatch({
                      type: "INCREMENT",
                    })
                  }
                >
                  +
                </button>
              </div>
              <div className="down-left">
                <p>#900:00</p>
                <p>#900:00</p>
                <Button text="Remove" className="remove" />
              </div>
            </article>

            <div className="down">
              <Button text="Add more items" className="addmore" />
              <Button text="Checkout" className="checkout" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Add;
