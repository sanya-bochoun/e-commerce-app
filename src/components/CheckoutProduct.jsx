import React from "react";
import "./CheckoutProduct.css";
import StarIcon from "@mui/icons-material/Star";
import Button from "./Button";

const CheckoutProduct = ({
  id,
  title,
  price,
  rating,
  image,
  onRemove,
  hideActions = false,
}) => {
  // แยกราคาเป็นส่วนหลักและทศนิยม
  const priceParts =
    typeof price === "number"
      ? price.toFixed(2).split(".")
      : String(price ?? "0").split(".");
  const mainPrice = priceParts[0];
  const decimalPrice = priceParts[1] || "00";

  return (
    <div className="checkoutProduct" data-product-id={id}>
      <img
        src={image}
        alt={title || "product"}
        className="checkoutProduct__image"
      />

      <div className="checkoutProduct__info">
        <p className="checkoutProduct__title">{title}</p>
        <p className="checkoutProduct__price">
          <small className="checkoutProduct__priceSymbol">$</small>
          <strong className="checkoutProduct__priceMain">{mainPrice}</strong>
          <sup className="checkoutProduct__priceDecimal">.{decimalPrice}</sup>
        </p>
        <div className="checkoutProduct__ratingMain">
          {Array.from({ length: rating || 0 }).map((_, idx) => (
            <StarIcon className="checkoutProduct__rating" key={idx} />
          ))}
        </div>

        {!hideActions && onRemove && (
          <Button onClick={onRemove} variant="danger">
            Remove from Basket
          </Button>
        )}
      </div>
    </div>
  );
};

export default CheckoutProduct;
