import React from "react";
import "../component/styles/Addcart.css";
import Button from "../component/Button";
import { useState, useEffect } from "react";

const Addcart = () => {
  const [cartData, setCartData] = useState([]);

  const addToCart = (item) => {
    const addedItem = JSON.parse(localStorage.getItem("cart")) || [];
    addedItem.push(item);

    localStorage.setItem("cart", JSON.stringify(addedItem));
    console.log("AddedItem:", addedItem);
  };

  const removeCart = (index) => {
    const deleteCart = cartData.filter((_, i) => i !== index);
    setCartData(deleteCart);
    localStorage.setItem("cart", JSON.stringify(deleteCart));
  };

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartData(storedCart);
  }, []);

  return (
    <div className="addcart-container">
      <div className="addcart-holder">
        <div className="cart_head">
          {cartData.length > 0 ? (
            <h4>Your Cart ({cartData.length} item)</h4>
          ) : (
            <h4>Your Cart is empty</h4>
          )}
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
          {cartData.length > 0 ? (
            cartData.map((item, index) => (
              <div key={index}>
                <div className="cart-up">
                  <div className="up-con">
                    <img src={item.image} alt={item.title} />
                    <div className="up-left">
                      <p>{item.title}</p>
                      <p>
                        <span>${item.price.toFixed(2)}</span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="cart-down">
                  <article className="down-right">
                    <div className="down-left">
                      <Button
                        text="Add more items"
                        className="addmore"
                        onClick={() => addToCart(item)}
                      />
                      <Button text="Checkout" className="checkout" />
                      <Button
                        text="Remove"
                        className="remove"
                        onClick={() => removeCart(index)}
                      />
                    </div>
                  </article>
                </div>
              </div>
            ))
          ) : (
            <div className="down">
              <Button text="Add more items" className="addmore" />
              <Button text="Checkout" className="checkout" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Addcart;
