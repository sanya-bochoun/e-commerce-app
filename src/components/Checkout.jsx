import React from "react";
import "./Checkout.css";
import CheckoutProduct from "./CheckoutProduct";
import bagImage from "../assets/bag.jpg";
import speakerImage from "../assets/peaker.jpg";
import ps5ProImage from "../assets/ps5pro.jpg";
import Subtotal from "./Subtotal";

const Checkout = () => {
  const handleRemove = (id) => {
    // TODO: Implement remove from basket functionality
    console.log("Remove product:", id);
  };

  // ข้อมูลสินค้าในตะกร้า
  const basketItems = [
    {
      id: "1000527",
      title: "Vimapo Foldable Travel Duffle Bag with Trolley Sleeve 40L - 18x14x8 inches Airline Underseat Lightweight Travel Bag - Packable Ripstop Nylon Carry on Bag...",
      price: 29.99,
      rating: 5,
      image: bagImage,
    },
    {
      id: "1000528",
      title: "Anker Soundcore 2 Portable Bluetooth Speaker with Stereo Sound, Bluetooth 5, Bassup, IPX7 Waterproof, 24-Hour Playtime, Wireless Stereo Pairing, Speaker for...",
      price: 39.71,
      rating: 4.5,
      image: speakerImage,
    },
    {
      id: "1000531",
      title: "PlayStation 5 Console – Marvel's Spider-Man 2 Limited Edition Bundle",
      price: 800,
      rating: 5,
      image: ps5ProImage,
    },
  ];

  return (
    <div className="checkout">
      <div className="checkout__left">
          <img src="https://images-na.ssl-images-amazon.com/images/G/02/UK_CCMP/TM/OCC_Amazon1._CB423492668_.jpg"  alt="" className="checkout__ad" />

          <div>
               <h2 className="checkout__title">
                    Your Shopping Basket
               </h2>

               {basketItems.map((item) => (
                 <CheckoutProduct
                   key={item.id}
                   id={item.id}
                   title={item.title}
                   price={item.price}
                   rating={item.rating}
                   image={item.image}
                   onRemove={() => handleRemove(item.id)}
                 />
               ))}

          </div>
      </div>

      <div className="checkout__right">
          <Subtotal items={basketItems} />
      </div>
    </div>
  );
};

export default Checkout;
