import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="container border-bottom mb-4 mb-md-5">

      <div className="text-center py-4 py-md-5 px-3">

        <h1 className="fs-3 fs-md-1 fw-semibold">
          Zerodha Products
        </h1>

        <h3 className="text-muted mt-3 fs-6 fs-md-4">
          Sleek, modern, and intuitive trading platforms
        </h3>

        <p className="mt-3 mb-4 mb-md-5">
          Check out our{" "}
          <Link to="/investments" style={{ textDecoration: "none" }}>
            investment offerings{" "}
            <i className="fa-solid fa-arrow-right ms-1"></i>
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Hero;