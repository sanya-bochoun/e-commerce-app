import React from "react";
import "./Checkout.css";
import CheckoutProduct from "./CheckoutProduct";
import Subtotal from "./Subtotal";
import { useStateValue } from "./StateContext";

const Checkout = () => {
  const [{ basket }, dispatch] = useStateValue();

  const handleRemove = (id) => {
    dispatch({
      type: "REMOVE_FROM_BASKET",
      id: id,
    });
  };

  return (
    <div className="checkout">
      <div className="checkout__left">
          <img src="https://images-na.ssl-images-amazon.com/images/G/02/UK_CCMP/TM/OCC_Amazon1._CB423492668_.jpg"  alt="" className="checkout__ad" />

          <div>
               <h2 className="checkout__title">
                    Your Shopping Basket
               </h2>

               {basket.length === 0 ? (
                 <div className="checkout__empty" aria-live="polite">
                   <h3>Your Shopping Basket is empty</h3>
                   <p>
                     You have no items in your basket. Browse products and press
                     <span className="checkout__emptyHighlight"> Add to Basket </span>
                     เพื่อหยิบสินค้าเข้าตะกร้า
                   </p>
                   <a className="checkout__emptyCta" href="/">
                     กลับไปเลือกซื้อสินค้า
                   </a>
                 </div>
               ) : (
                 basket.map((item) => (
                   <CheckoutProduct
                     key={item.id}
                     id={item.id}
                     title={item.title}
                     price={item.price}
                     rating={item.rating}
                     image={item.image}
                     onRemove={() => handleRemove(item.id)}
                   />
                 ))
               )}

          </div>
      </div>

      <div className="checkout__right">
          {basket.length > 0 && <Subtotal items={basket} />}
      </div>
    </div>
  );
};

export default Checkout;
