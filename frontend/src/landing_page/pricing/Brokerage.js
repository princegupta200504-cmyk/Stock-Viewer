import React from "react";

function Brokerage() {
  return (
    <div className="container py-4 py-md-5">

      {/* Heading */}
      <div className="text-center mb-4 mb-md-5">
        <h1 className="fs-4 fs-md-2">Charges explained</h1>
      </div>

      {/* Content */}
      <div className="row">

        {/* Left Column */}
        <div className="col-12 col-lg-6 px-3 px-md-4 mb-4 mb-lg-0">

          <h5>Securities/Commodities transaction tax</h5>
          <p className="text-muted">
            Tax by the government when transacting on exchanges. Charged on both buy & sell for delivery and only on selling for intraday/F&O.
          </p>

          <h5>Transaction/Turnover Charges</h5>
          <p className="text-muted">
            Charged by exchanges (NSE, BSE, MCX) on the value of your transactions.
          </p>

          <h5>Call & trade</h5>
          <p className="text-muted">
            Additional charges of ₹50 per order for dealer-assisted trades.
          </p>

          <h5>Stamp charges</h5>
          <p className="text-muted">
            Government charges as per Indian Stamp Act for transactions.
          </p>

        </div>

        {/* Right Column */}
        <div className="col-12 col-lg-6 px-3 px-md-4">

          <h5>GST</h5>
          <p className="text-muted">
            18% tax on brokerage + transaction + SEBI charges.
          </p>

          <h5>SEBI Charges</h5>
          <p className="text-muted">
            ₹10 per crore + GST charged by SEBI.
          </p>

          <h5>DP Charges</h5>
          <p className="text-muted">
            ₹15.34 per scrip charged when selling stocks.
          </p>

          <h5>Pledging charges</h5>
          <p className="text-muted">
            ₹30 + GST per pledge request.
          </p>

          <h5>AMC</h5>
          <p className="text-muted">
            ₹300/year + GST for non-BSDA accounts.
          </p>

          <h5>Corporate action charges</h5>
          <p className="text-muted">
            ₹20 + GST for orders like OFS, buyback, etc.
          </p>

        </div>

      </div>

      {/* Disclaimer */}
      <div className="mt-4 mt-md-5 px-2 px-md-4">
        <h5>Disclaimer</h5>
        <p className="text-muted" style={{ lineHeight: "1.7" }}>
          Charges are indicative and may vary. Brokerage will not exceed rates specified by SEBI and exchanges. Additional statutory charges apply.
        </p>
      </div>

    </div>
  );
}

export default Brokerage;