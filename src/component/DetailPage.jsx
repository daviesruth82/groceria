import React, { useEffect } from "react";
import "./styles/Detail.css";
import Header from "./Header";
import axios from "axios";
import { useParams } from "react-router-dom";
import Button from "./Button";
import { useNavigate } from "react-router-dom";

const DetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const BaseUrl = `https://api.escuelajs.co/api/v1/products/${id}`;

  const [product, setProduct] = React.useState(null);
  const [isLoading, setLoading] = React.useState(true);

  const fetchDetail = async () => {
    try {
      const response = await axios.get(BaseUrl);
      setProduct(response.data);
    } catch (error) {
      console.log("error:", error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetail();
  }, [id]);

  if (isLoading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="detail-con">
      <div className="comp-container">
        <Header />

        <div className="detail-holder">
          <div className="right">
            <img src={product?.images?.[0]} alt={product?.title} />
          </div>

          <div className="left">
            <div className="UP">
              <div>
                <h3>{product?.title}</h3>
                <p>item code:s974330</p>
              </div>

              <div>
                <p>{product?.description}</p>
              </div>
            </div>

            <hr />

            <div className="MIDDLE">
              <div>
                <p>PRICE</p>
                <p>{product?.price}</p>
              </div>

              <div>
                <p>COLOR</p>
                <select>
                  <option value="">GREEN</option>
                  <option value="">BLUE</option>
                  <option value="">RED</option>
                </select>
              </div>

              <div>
                <p>QUANTITY</p>

                <div className="sel-con">
                  <select>
                    <option value="">1</option>
                    <option value="">2</option>
                    <option value="">3</option>
                    <option value="">4</option>
                    <option value="">5</option>
                  </select>

                  <Button
                    className="add"
                    text="ADD TO CART"
                    onClick={() => navigate(`/cart`)}
                  />
                </div>
              </div>
            </div>

            <hr />

            <div className="DOWN">
              <p>DETAILS</p>
              <p>DELIVERY</p>
              <p>RETURN</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailPage;
