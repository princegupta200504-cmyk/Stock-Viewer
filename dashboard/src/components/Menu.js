import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Menu.css";

const Menu = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const menus = [
    { name: "Dashboard", path: "/" },
    { name: "Orders", path: "/orders" },
    { name: "Holdings", path: "/holdings" },
    { name: "Positions", path: "/positions" },
    { name: "Funds", path: "/funds" },
    { name: "Apps", path: "/apps" },
  ];

  return (
    <>
      <div className="menu-container">

        {/* LOGO */}
        <img src="logo.png" className="logo" alt="logo" />

        {/* DESKTOP */}
        <div className="menu-desktop">
          {menus.map((item, index) => (
            <Link key={index} to={item.path} className="menu-item">
              {item.name}
            </Link>
          ))}
        </div>

        {/* MOBILE BUTTON */}
        <div
          className={`menu-btn ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>
      </div>

      {/* OVERLAY */}
      <div
        className={`overlay ${menuOpen ? "show" : ""}`}
        onClick={() => setMenuOpen(false)}
      />

      {/* MOBILE MENU */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {menus.map((item, index) => (
          <Link
            key={index}
            to={item.path}
            className="mobile-item"
            onClick={() => setMenuOpen(false)}
          >
            {item.name}
          </Link>
        ))}
      </div>
    </>
  );
};

export default Menu;