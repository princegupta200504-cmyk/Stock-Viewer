import React from "react";

function Universe() {
  const items = [
    {
      img: "media/images/zerodhaFundhouse (1).png",
      text: "Our asset management venture that is creating simple and transparent index funds to help you save for your goals",
    },
    {
      img: "media/images/sensibullLogo.svg",
      text: "Options trading platform that lets you create strategies, analyze positions, and examine data points",
    },
    {
      img: "media/images/tijori.svg",
      text: "Investment research platform that offers detailed insights on stocks, sectors, and more",
    },
    {
      img: "media/images/streak-logo1.png",
      text: "Systematic trading platform that allows you to create strategies without coding",
    },
    {
      img: "media/images/smallcaseLogo.png",
      text: "Thematic investing platform that helps you invest in diversified baskets",
    },
    {
      img: "media/images/dittoLogo.png",
      text: "Personalized advice on life and health insurance",
    },
  ];

  return (
    <div className="container py-4 py-md-5">

      {/* Heading */}
      <div className="text-center mb-4 mb-md-5 px-2">
        <h1 className="fs-3 fs-md-2">The Zerodha Universe</h1>
        <p className="text-muted">
          Extend your trading and investment experience even further with our partner platforms
        </p>
      </div>

      {/* Cards */}
      <div className="row text-center">
        {items.map((item, index) => (
          <div key={index} className="col-12 col-sm-6 col-lg-4 mb-4">
            
            <div className="p-4 h-100 border rounded-3 shadow-sm">
              <img
                src={item.img}
                className="img-fluid mb-3"
                alt="partner"
                style={{ height: "70px", objectFit: "contain" }}
              />
              <p className="text-muted small mb-0">
                {item.text}
              </p>
            </div>

          </div>
        ))}
      </div>

      {/* Button */}
      <div className="d-flex justify-content-center mt-4 mt-md-5">
        <button className="btn btn-primary px-4 py-2 fs-6 fs-md-5">
          Sign up for free
        </button>
      </div>

    </div>
  );
}

export default Universe;