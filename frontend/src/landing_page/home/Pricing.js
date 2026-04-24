import React from "react";
import { Link } from "react-router-dom"; // Import Link from react-router-dom

function Pricing() {
  return (
    <div className="container py-4 py-md-5">
      <div className="row align-items-center">
        {/* Left Content */}
        <div className="col-12 col-lg-5 mb-4 mb-lg-0 px-3 px-md-4">
          <h1 className="mb-3 fs-4 fs-md-2">
            Unbeatable pricing
          </h1>

          <p className="text-muted" style={{ lineHeight: "1.7" }}>
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>

          {/* href="#" ki jagah to="/pricing" ka use karein */}
          <Link to="/pricing" style={{ textDecoration: "none" }}>
            See Pricing <i className="fa-solid fa-arrow-right ms-1"></i>
          </Link>
        </div>

        {/* Right Cards */}
        <div className="col-12 col-lg-7">
          <div className="row text-center">
            {/* Card 1 */}
            <div className="col-12 col-sm-6 mb-4">
              <div className="border rounded-3 p-4 h-100 shadow-sm">
                <h1 className="mb-2 fw-bold">₹0</h1>
                <p className="text-muted mb-0">
                  Free equity delivery <br /> and direct mutual funds
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="col-12 col-sm-6 mb-4">
              <div className="border rounded-3 p-4 h-100 shadow-sm">
                <h1 className="mb-2 fw-bold">₹20</h1>
                <p className="text-muted mb-0">
                  Intraday and F&O
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;