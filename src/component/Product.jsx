import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import { TailSpin } from "react-loader-spinner";
import Button from "./Button";
import { useNavigate } from "react-router-dom";

const Product = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [isLoading, setLoading] = useState(true);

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

  useEffect(() => {
    Data();
  }, []);
  return (
    <div>
      <article>
        {isLoading ? (
          <div className="loading">
            <TailSpin />
          </div>
        ) : (
          <div className="card-cons">
            {products.map((item, index) => (
              <div className="card" key={index}>
                <img src={item.images} alt={item.title} />
                <div className="card-text">
                  <h3>{item.title}</h3>
                  <p>${item.price}</p>
                  <Button
                    text="Show Details"
                    className="cartbtn"
                    onClick={() => navigate(`/product-detail/${item.id}`)}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </article>
    </div>
  );
};

export default Product;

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
          onMouseLeave={() => setshowCategories(false)}
        >
          {category?.map((item, index) => (
            <Button
              text={item}
              key={index}
              style={{
                display: item === "see all" ? "none" : "block",
              }}
              className="seeAllBtn"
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
                </div>
              </div>
            ) : null,
          )}
        </div>
      )}
    </article>
  </div>
</div>;
