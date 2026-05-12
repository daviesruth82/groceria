import React from "react";
import "./styles/Cart.css";
import { useState, useEffect } from "react";
import axios from "axios";
import Button from "../component/Button";
import { TailSpin } from "react-loader-spinner";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const navigate = useNavigate();

  const [category, setCategory] = useState(["see all", "All"]);
  const [showCategories, setshowCategories] = useState(false);
  const [categoryIndex, setCategoryIndex] = useState(null);
  const [products, setProducts] = useState([]);
  const [isLoading, setLoading] = useState(true);

  const BaseUrl = "https://fakestoreapi.com/products/categories";
  const URL = "https://fakestoreapi.com/products";

  const Data = async () => {
    try {
      const res = await axios.get(URL);
      setProducts(res.data);
      setLoading(false);
    } catch (error) {
      console.error(error.message);
    }
  };

  const fetchData = async () => {
    try {
      const res = await axios.get(BaseUrl);
      setCategory([...category, ...res.data]);
    } catch (error) {
      console.error(error.message);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    Data();
  }, []);

  const addToCart = (cart) => {
    const addedCart = JSON.parse(localStorage.getItem("cart")) || [];
    addedCart.push(cart);
    localStorage.setItem("cart", JSON.stringify(addedCart));
    console.log("AddedCart:", addedCart);
  };

  return (
    <div className="Cart-container">
      <div className="cart-holder">
        <article className="category">
          {category?.map((item, index) => (
            <Button
              text={item}
              key={index}
              onMouseEnter={() => {
                item === "see all" ? setshowCategories(true) : null;
              }}
              style={{
                backgroundColor: item === "see all" ? "transparent" : null,
                color: item === "see all" ? "black" : null,
              }}
              className={` ${item === "see all" ? "seeAll" : "AllBtn"}`}
              onClick={() => setCategoryIndex(index)}
            />
          ))}

          {showCategories ? (
            <div
              className="seeAll-drop"
              onMouseLeave={() => {
                setshowCategories(false);
              }}
            >
              {category?.map((item, index) => (
                <Button
                  text={item}
                  key={index}
                  style={{
                    display: item === "see all" ? "none" : "block",
                  }}
                  className="seeAllBtn"
                  onClick={() => setCategoryIndex(index)}
                />
              ))}
            </div>
          ) : null}
        </article>

        <article>
          {isLoading ? (
            <div className="loading">
              <TailSpin />
            </div>
          ) : (
            <div className="card-cons">
              {products.map((item) =>
                item.category === category[categoryIndex] ? (
                  <div className="card" key={item.id}>
                    <img src={item.image} alt={item.title} />
                    <div className="card-text">
                      <h3>{item.title}</h3>
                      <p>${item.price.toFixed(2)}</p>
                      <Button
                        text="Show Details"
                        className="cartbtn"
                        onClick={() => navigate(`/product-detail/${item.id}`)}
                      />
                      <Button
                        text="Add to Cart"
                        className="cartbtn"
                        onClick={() => addToCart(item)}
                      />
                    </div>
                  </div>
                ) : category[categoryIndex] === "All" ? (
                  <div className="card" key={item.id}>
                    <img src={item.image} alt={item.title} />
                    <div className="card-text">
                      <h3>{item.title}</h3>
                      <p>${item.price.toFixed(2)}</p>
                      <Button
                        text="Show Details"
                        className="cartbtn"
                        onClick={() => navigate(`/product-detail/${item.id}`)}
                      />
                      <Button
                        text="Add to Cart"
                        className="cartbtn"
                        onClick={() => addToCart(item)}
                      />
                    </div>
                  </div>
                ) : null,
              )}
            </div>
          )}
        </article>
      </div>
    </div>
  );
};

export default Cart;
