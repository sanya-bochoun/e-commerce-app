import React from "react";
import "./Product.css";
import StarIcon from "@mui/icons-material/Star";
import productBagImage from "../assets/bag.jpg";

const Product = () => {
  return (
    
      <div className="product">
        <div className="product__info">
          <p>Vimapo Foldable Travel Duffle Bag with Trolley Sleeve 40L - 18x14x8 inches Airline Underseat Lightweight Travel Bag - Packable Ripstop Nylon Carry on Bag...</p>
          <p className="product__price">
            <small>$</small>
            <strong>30</strong>
          </p>
          <div className="product__ratingMain">
            <StarIcon className="product__rating" />
            <StarIcon className="product__rating" />
            <StarIcon className="product__rating" />
          </div>
        </div>

        <img src={productBagImage} alt="bag" />

        <button>Add to Basket</button>
      </div>
    
  );
};

export default Product;
