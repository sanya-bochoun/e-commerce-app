import React from "react";
import "./Home.css";
import Product from "./Product";
import bagImage from "../assets/bag.jpg";
import speakerImage from "../assets/peaker.jpg";
import cellPhoneImage from "../assets/mobile.jpg";
import cookerImage from "../assets/cooker.jpg";
import ps5ProImage from "../assets/ps5pro.jpg";
import tvImage from "../assets/tv57.jpg";


const Home = () => {
  return (
    <div className="home">
      <div className="home__container">
          <img
            src="https://cdn.pixabay.com/photo/2015/12/08/10/38/online-shopping-1082727_1280.jpg"
            alt="Single's Day Banner"
            className="home__image"
          />

          <div className="home__row">
            <Product
              id="1000527"
              title="Vimapo Foldable Travel Duffle Bag with Trolley Sleeve 40L - 18x14x8 inches Airline Underseat Lightweight Travel Bag - Packable Ripstop Nylon Carry on Bag..."
              price={29.99}
              rating={5}
              image={bagImage}
            />
            <Product
              id="1000528"
              title="Anker Soundcore 2 Portable Bluetooth Speaker with Stereo Sound, Bluetooth 5, Bassup, IPX7 Waterproof, 24-Hour Playtime, Wireless Stereo Pairing, Speaker for..."
              price={39.71}
              rating={4.5}
              image={speakerImage}
            />
          </div>
          <div className="home__row">
            <Product
              id="1000529"
              title="Motorola Moto G 5G | 2024 | Unlocked | Made for US 4/128GB | 50MP Camera | Sage Green"
              price={149.99}
              rating={5}
              image={cellPhoneImage}
            />
            <Product
              id="1000530"
              title="CUCKOO Twin Pressure Rice Cooker 6-Cup Uncooked / 12-Cup Cooked with Nonstick Inner Pot, Versatile Rice Maker & Warmer with 16 Menu Options, Open Cooking Mode, Voice Guide, White (CRP-ST0609FW)"
              price={229.99}
              rating={5}
              image={cookerImage}
            />
            <Product
              id="1000531"
              title="PlayStation 5 Console – Marvel’s Spider-Man 2 Limited Edition Bundle"
              price={800}
              rating={5}
              image={ps5ProImage}
            />
          </div>
          <div className="home__row">
            <Product
              id="1000532"
              title="Samsung 57 INCH Odyssey Neo G9 Dual 4K UHD Quantum Mini-LED Curved Gaming Monitor Bundle with Tech Smart USA Elite Suite 18 Standard Editing Software Bundle + 2 Year CPS Enhanced Protection Pack"
              price={1899.99}
              rating={5}
              image={tvImage}
            />
          </div>
        </div>
      </div>
  );
};

export default Home;
