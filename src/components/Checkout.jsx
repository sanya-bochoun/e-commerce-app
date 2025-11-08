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
                 <div>
                   <h2>Your Shopping Basket is empty</h2>
                   <p>You have no items in your basket. To buy one or more items, click "Add to Basket" next to the item.</p>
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
