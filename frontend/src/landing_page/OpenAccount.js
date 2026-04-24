import React from "react";
import { Link } from "react-router-dom";

function OpenAccount() {
  return (
    <div className="container py-5 my-5">
      
      <div className="row justify-content-center text-center">

        <div className="col-12 col-md-10 col-lg-8">

          {/* Heading */}
          <h1 className="mt-3 fw-bold">
            Open a Zerodha account
          </h1>

          {/* Description */}
          <p className="text-muted mt-3">
            Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.
          </p>

          {/* Button */}
          <Link
            to="/signup"
            className="btn btn-primary px-4 py-2 fs-5 mt-3"
          >
            Sign up for free
          </Link>

        </div>
      </div>

    </div>
  );
}

export default OpenAccount;