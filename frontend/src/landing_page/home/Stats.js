import React from "react";
import { Link } from "react-router-dom";

function Stats() {
  return (
    <div className="container py-4 py-md-5">
      <div className="row align-items-center">

        {/* Left Content */}
        <div className="col-12 col-lg-6 mb-4 mb-lg-0 px-3 px-md-4">

          <h1 className="fs-4 fs-md-2 mb-4">
            Trust with Confidence
          </h1>

          <h2 className="fs-6 fs-md-5">Customer-first always</h2>
          <p className="text-muted mb-4" style={{ lineHeight: "1.7" }}>
            That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores
            of equity investments, making us India’s largest broker.
          </p>

          <h2 className="fs-6 fs-md-5">No spam or gimmicks</h2>
          <p className="text-muted mb-4" style={{ lineHeight: "1.7" }}>
            No gimmicks, spam, or annoying push notifications. High quality apps
            that you use at your pace.
          </p>

          <h2 className="fs-6 fs-md-5">The Zerodha universe</h2>
          <p className="text-muted mb-4" style={{ lineHeight: "1.7" }}>
            Not just an app, but a whole ecosystem with tailored services.
          </p>

          <h2 className="fs-6 fs-md-5">Do better with money</h2>
          <p className="text-muted" style={{ lineHeight: "1.7" }}>
            With initiatives like Nudge and Kill Switch, we help you manage money better.
          </p>

        </div>

        {/* Right Section */}
        <div className="col-12 col-lg-6 text-center">

          <img
            src="media/images/ecosystem.png"
            className="img-fluid mb-4"
            alt="ecosystem"
            style={{ maxWidth: "90%" }}
          />

          {/* Links */}
          <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">

            <Link to="/products" style={{ textDecoration: "none" }}>
              Explore our products
              <i className="fa-solid fa-arrow-right ms-1"></i>
            </Link>

            <Link to="/kite-demo" style={{ textDecoration: "none" }}>
              Try Kite demo
              <i className="fa-solid fa-arrow-right ms-1"></i>
            </Link>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Stats;