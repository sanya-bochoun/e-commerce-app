import React from "react";
import "./Header.css";
import ShoppingBasketIcon from "@mui/icons-material/ShoppingBasket";
import LocalGroceryStoreIcon from "@mui/icons-material/LocalGroceryStore";
import SearchIcon from "@mui/icons-material/Search";
import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useStateValue } from "./StateContext";

const Header = () => {
  const navigate = useNavigate();
  const [{ basket, user }] = useStateValue();

  const getBasketCount = () => {
    return basket?.length || 0;
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      navigate("/");
    } catch (error) {
      console.error("sign out error", error);
    }
  };

  const greetingName = user?.displayName || user?.email || "Guest";

  return (
    <div className="header">
      {/* LOGO */}
      <Link to="/" style={{ textDecoration: "none" }}>
        <div className="header__logo">
          <h2 className="header__logoTitle">tazzyo.</h2>
          <LocalGroceryStoreIcon className="header__logoImage" fontSize="large" />
        </div>
      </Link>

      {/* SEARCH BAR */}
      <div className="header__search">
        <input type="text" className="header__searchInput" />
        <SearchIcon className=" header__searchIcon" />
      </div>

      {/* NAVBAR */}
      <div className="header__nav">
        {user ? (
          <button className="nav__item nav__authButton" onClick={handleSignOut}>
            <span className="nav__itemLineOne">Hello {greetingName}</span>
            <span className="nav__itemLineTwo">Sign Out</span>
          </button>
        ) : (
          <Link to="/login" className="nav__item nav__itemLink">
            <span className="nav__itemLineOne">Hello Guest</span>
            <span className="nav__itemLineTwo">Sign In</span>
          </Link>
        )}
        <div className="nav__item">
          <span className="nav__itemLineOne">Your</span>
          <span className="nav__itemLineTwo">Shop</span>
        </div>
        <Link to="/checkout" style={{ textDecoration: "none" }}>
          <div className="nav__itemBasket">
            <ShoppingBasketIcon className="itemBasket" />
            <span className="nav__itemLineTwo nav__basketCount">{getBasketCount()}</span>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Header;
