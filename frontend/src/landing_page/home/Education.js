import React from "react";
import { Link } from "react-router-dom";

function Education() {
  return (
    <div className="container py-4 py-md-5">

      <div className="row align-items-center">

        {/* Image Section */}
        <div className="col-12 col-md-6 text-center mb-4 mb-md-0">
          <img
            src="media/images/education.svg"
            className="img-fluid"
            style={{ maxWidth: "85%" }}
            alt="education"
          />
        </div>

        {/* Content Section */}
        <div className="col-12 col-md-6 px-3 px-md-4">

          <h1 className="mb-3 fs-4 fs-md-2">
            Free and open market education
          </h1>

          <p className="text-muted" style={{ lineHeight: "1.7" }}>
            Varsity, the largest online stock market education book in the world
            covering everything from basics to advanced trading.
          </p>

          <Link
            to="/varsity"
            className="d-inline-block mb-3"
            style={{ textDecoration: "none" }}
          >
            Varsity <i className="fa-solid fa-arrow-right ms-1"></i>
          </Link>

          <p className="mt-3 text-muted" style={{ lineHeight: "1.7" }}>
            TradingQ&A, the most active trading and investment community in India
            for all your market related queries.
          </p>

          <Link to="/trading-qna" style={{ textDecoration: "none" }}>
            Trading Q&A <i className="fa-solid fa-arrow-right ms-1"></i>
          </Link>

        </div>

      </div>
    </div>
  );
}

export default Education;