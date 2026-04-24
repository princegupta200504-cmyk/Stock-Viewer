import React from "react";

function Footer() {
  return (
    <footer style={{ backgroundColor: "rgb(240,240,240)" }}>

      <div className="container border-top pt-5">

        <div className="row">

          {/* Logo Section */}
          <div className="col-12 col-md-6 col-lg-3 mb-4">
            <img
              src="media/images/logo.svg"
              alt="logo"
              style={{ width: "120px" }}
              className="mb-3"
            />

            <p className="text-muted small">
              © 2010 - 2026, Zerodha Broking Ltd. All rights reserved.
            </p>

            <div className="d-flex gap-3">
              <a href="#"><i className="fa-brands fa-telegram text-dark"></i></a>
              <a href="#"><i className="fa-brands fa-square-facebook text-dark"></i></a>
              <a href="#"><i className="fa-brands fa-instagram text-dark"></i></a>
              <a href="#"><i className="fa-brands fa-linkedin text-dark"></i></a>
            </div>
          </div>

          {/* Account */}
          <div className="col-6 col-md-3 col-lg-2 mb-4">
            <p className="fw-semibold">Account</p>
            <a href="#" className="d-block text-muted text-decoration-none">Open demat account</a>
            <a href="#" className="d-block text-muted text-decoration-none">Minor account</a>
            <a href="#" className="d-block text-muted text-decoration-none">NRI account</a>
            <a href="#" className="d-block text-muted text-decoration-none">HUF account</a>
          </div>

          {/* Support */}
          <div className="col-6 col-md-3 col-lg-2 mb-4">
            <p className="fw-semibold">Support</p>
            <a href="#" className="d-block text-muted text-decoration-none">Contact us</a>
            <a href="#" className="d-block text-muted text-decoration-none">Support portal</a>
            <a href="#" className="d-block text-muted text-decoration-none">Downloads</a>
          </div>

          {/* Company */}
          <div className="col-6 col-md-3 col-lg-2 mb-4">
            <p className="fw-semibold">Company</p>
            <a href="#" className="d-block text-muted text-decoration-none">About</a>
            <a href="#" className="d-block text-muted text-decoration-none">Careers</a>
            <a href="#" className="d-block text-muted text-decoration-none">Press</a>
          </div>

          {/* Quick Links */}
          <div className="col-6 col-md-3 col-lg-3 mb-4">
            <p className="fw-semibold">Quick links</p>
            <a href="#" className="d-block text-muted text-decoration-none">IPO</a>
            <a href="#" className="d-block text-muted text-decoration-none">Brokerage</a>
            <a href="#" className="d-block text-muted text-decoration-none">Market holidays</a>
          </div>

        </div>

        {/* Disclaimer (shortened for UI) */}
        <div className="mt-4 text-muted small" style={{ lineHeight: "1.6" }}>
          <p>
            Investments in securities market are subject to market risks. Read all documents carefully before investing.
          </p>
          <p>
            Prevent unauthorized transactions. Update your mobile/email with your broker.
          </p>
        </div>

      </div>

      {/* Bottom Links */}
      <div className="container d-flex flex-wrap justify-content-center gap-3 py-3 small">
        <a href="#" className="text-muted text-decoration-none">NSE</a>
        <a href="#" className="text-muted text-decoration-none">BSE</a>
        <a href="#" className="text-muted text-decoration-none">MCX</a>
        <a href="#" className="text-muted text-decoration-none">Privacy policy</a>
      </div>

    </footer>
  );
}

export default Footer;