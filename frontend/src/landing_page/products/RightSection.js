import React from "react";

function RightSection({
  imageUrl,
  productName,
  productDescription,
  learnMore,
}) {
  return (
    <div className="container py-4 py-md-5">

      <div className="row align-items-center">

        {/* Text Section */}
        <div className="col-12 col-md-6 order-2 order-md-1 px-3 px-md-5">
          
          <h1 className="fs-4 fs-md-2 mb-3">
            {productName}
          </h1>

          <p className="text-muted" style={{ lineHeight: "1.7" }}>
            {productDescription}
          </p>

          <a href={learnMore} className="d-inline-block mt-2">
            Learn More <i className="fa-solid fa-arrow-right-long ms-1"></i>
          </a>

        </div>

        {/* Image Section */}
        <div className="col-12 col-md-6 text-center order-1 order-md-2 mb-4 mb-md-0">
          
          <img
            src={imageUrl}
            className="img-fluid"
            alt={productName}
            style={{ maxWidth: "90%" }}
          />

        </div>

      </div>
    </div>
  );
}

export default RightSection;