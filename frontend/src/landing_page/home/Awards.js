import React from "react";

function Awards() {
  return (
    <div className="container py-4 py-md-5">

      <div className="row align-items-center">

        {/* Image Section */}
        <div className="col-12 col-md-6 text-center mb-4 mb-md-0">
          <img
            src="media/images/largestBroker.svg"
            className="img-fluid"
            alt="largest broker"
            style={{ maxWidth: "90%" }}
          />
        </div>

        {/* Content Section */}
        <div className="col-12 col-md-6 px-3 px-md-4">
          
          <h1 className="fs-4 fs-md-2 mb-3">
            Largest stock broker in India
          </h1>

          <p className="mb-4 text-muted" style={{ lineHeight: "1.7" }}>
            2+ million Zerodha clients contribute to over 15% of all retail
            order volumes in India daily by trading and investing in:
          </p>

          <div className="row">
            
            <div className="col-12 col-sm-6">
              <ul className="ps-3">
                <li>Futures and Options</li>
                <li>Commodity derivatives</li>
                <li>Currency derivatives</li>
              </ul>
            </div>

            <div className="col-12 col-sm-6">
              <ul className="ps-3">
                <li>Stocks & IPOs</li>
                <li>Direct mutual funds</li>
                <li>Bonds and govt. securities</li>
              </ul>
            </div>

          </div>

          {/* Logos */}
          <div className="text-center text-md-start">
            <img
              src="media/images/pressLogos.png"
              className="img-fluid mt-4"
              alt="press logos"
              style={{ maxWidth: "80%" }}
            />
          </div>

        </div>
      </div>
    </div>
  );
}

export default Awards;