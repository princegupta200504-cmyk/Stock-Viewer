import React from "react";

function Hero() {
  return (
    <div
      className="container-fluid py-4 py-md-5 px-3 px-md-5"
      style={{ backgroundColor: "#F0F0F0" }}
    >
      {/* Top Row */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-4">

        <h1 className="fs-4 fs-md-2 mb-3 mb-md-0">
          Support Portal
        </h1>

        <button className="btn btn-primary">
          My Tickets
        </button>

      </div>

      {/* Search Bar */}
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">

          <div className="input-group shadow-sm">

            <span className="input-group-text bg-white border-end-0">
              <i className="fa fa-search text-muted"></i>
            </span>

            <input
              type="text"
              className="form-control border-start-0"
              placeholder="Eg: How do I open my account, How do I activate F&O..."
            />

          </div>

        </div>
      </div>

    </div>
  );
}

export default Hero;