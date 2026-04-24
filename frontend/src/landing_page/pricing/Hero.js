import React from "react";

function Hero() {
  return (
    <div className="container py-4 py-md-5">

      {/* Heading Section */}
      <div className="row text-center border-bottom pb-3 pb-md-4 mb-4 mb-md-5">
        <h1 className="fs-3 fs-md-1">Charges</h1>
        <h4 className="text-muted fs-6 fs-md-5 mt-2">
          List of all charges and taxes
        </h4>
      </div>

      {/* Cards Section */}
      <div className="row text-center">

        {/* Card 1 */}
        <div className="col-12 col-sm-6 col-lg-4 mb-4">
          <div className="p-4 h-100 border rounded-3 shadow-sm">
            <img
              src="media/images/pricingEquity.svg"
              className="img-fluid mb-3"
              alt="Equity delivery"
              style={{ maxHeight: "120px" }}
            />
            <h5 className="mb-2">Free equity delivery</h5>
            <p className="text-muted mb-0">
              All equity delivery investments (NSE, BSE) are absolutely free — ₹0 brokerage.
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-12 col-sm-6 col-lg-4 mb-4">
          <div className="p-4 h-100 border rounded-3 shadow-sm">
            <img
              src="media/images/intradayTrades.svg"
              className="img-fluid mb-3"
              alt="Intraday trades"
              style={{ maxHeight: "120px" }}
            />
            <h5 className="mb-2">Intraday and F&O trades</h5>
            <p className="text-muted mb-0">
              Flat ₹20 or 0.03% (whichever is lower) per executed order across equity, currency, and commodity trades.
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-12 col-sm-6 col-lg-4 mb-4">
          <div className="p-4 h-100 border rounded-3 shadow-sm">
            <img
              src="media/images/pricingEquity.svg"
              className="img-fluid mb-3"
              alt="Mutual funds"
              style={{ maxHeight: "120px" }}
            />
            <h5 className="mb-2">Free direct mutual funds</h5>
            <p className="text-muted mb-0">
              All direct mutual fund investments are free — ₹0 commissions & DP charges.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Hero;