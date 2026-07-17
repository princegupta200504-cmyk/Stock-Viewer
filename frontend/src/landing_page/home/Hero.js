import React from "react";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <div className="container py-4 py-md-5 mb-4 mb-md-5">
      <div className="row text-center justify-content-center">

        {/* Image */}
        <div className="col-12 mb-3 mb-md-4">
          <img
            src="media/images/homeHero.png"
            alt="Hero"
            className="img-fluid"
            style={{ maxWidth: "100%", height: "auto" }}
          />
        </div>

        {/* Heading */}
        <div className="col-12 px-3">
          <h1 className="mt-2 fw-semibold fs-4 fs-md-1">
            Invest in everything
          </h1>

          <p
            className="text-muted mt-2 mb-3"
            style={{ maxWidth: "600px", margin: "0 auto", lineHeight: "1.6" }}
          >
            Online platform to invest in stocks, derivatives, mutual funds,
            ETFs, bonds, and more.
          </p>
        </div>

        {/* Button */}
        <div className="col-12">
          <button
            className="btn btn-primary px-4 py-2 fs-6 fs-md-5"
            onClick={() => navigate("/signup")}
          >
            Sign up for free
          </button>
        </div>

      </div>
    </div>
  );
}

export default Hero;