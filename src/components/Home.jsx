import React from "react";
import "./Home.css";
import Product from "./Product";

const Home = () => {
  return (
    <div>
      <div className="home">
        <div className="home__container">
          
          <img src="https://cdn.pixabay.com/photo/2015/12/08/10/38/online-shopping-1082727_1280.jpg" alt="Single's Day Banner" className="home__image" />

          <div className="home__row">
               <Product />
               <Product />
          </div>
          <div className="home__row">
                <Product />
                <Product />
                <Product />
          </div>
          <div className="home__row">
                <Product />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
