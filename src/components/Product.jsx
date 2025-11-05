import React from "react";
import "./Product.css";
import StarIcon from "@mui/icons-material/Star";
import Button from "./Button";

const Product = ({ id, title, price, rating, image }) => {
  // แยกราคาเป็นส่วนหลักและทศนิยม
  const priceParts = typeof price === 'number' ? price.toFixed(2).split('.') : String(price).split('.');
  const mainPrice = priceParts[0];
  const decimalPrice = priceParts[1] || '00';

  return (
    <div className="product" data-product-id={id}>
      <div className="product__info">
        <p>{title}</p>
        <p className="product__price">
          <small className="product__priceSymbol">$</small>
          <strong className="product__priceMain">{mainPrice}</strong>
          <sup className="product__priceDecimal">.{decimalPrice}</sup>
        </p>
        <div className="product__ratingMain">
          {Array.from({ length: rating || 0 }).map((_, idx) => (
            <StarIcon className="product__rating" key={idx} />
          ))}
        </div>
      </div>

      <img src={image} alt={title || "product"} />

      <Button>Add to Basket</Button>
    </div>
  );
};

export default Product;
