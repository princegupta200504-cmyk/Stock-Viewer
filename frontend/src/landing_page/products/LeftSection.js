import React from "react";

function LeftSection({
  imageUrl,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container py-4 py-md-5">

      <div className="row align-items-center">

        {/* Image Section */}
        <div className="col-12 col-md-6 text-center mb-4 mb-md-0">
          <img
            src={imageUrl}
            className="img-fluid"
            alt={productName}
            style={{ maxWidth: "90%" }}
          />
        </div>

        {/* Text Section */}
        <div className="col-12 col-md-6 px-3 px-md-5">

          <h1 className="fs-4 fs-md-2 mb-3">
            {productName}
          </h1>

          <p className="text-muted" style={{ lineHeight: "1.7" }}>
            {productDescription}
          </p>

          {/* Links */}
          <div className="mt-3">
            <a href={tryDemo} className="me-3 d-inline-block mb-2">
              Try Demo <i className="fa-solid fa-arrow-right-long ms-1"></i>
            </a>

            <a href={learnMore} className="d-inline-block mb-2">
              Learn More <i className="fa-solid fa-arrow-right-long ms-1"></i>
            </a>
          </div>

          {/* App Buttons */}
          <div className="mt-3 d-flex flex-wrap gap-3 justify-content-center justify-content-md-start">
            
            <a href={googlePlay}>
              <img
                src="media/images/googlePlayBadge.svg"
                alt="Google Play"
                className="img-fluid"
                style={{ maxWidth: "140px" }}
              />
            </a>

            <a href={appStore}>
              <img
                src="media/images/appstoreBadge.svg"
                alt="App Store"
                className="img-fluid"
                style={{ maxWidth: "140px" }}
              />
            </a>

          </div>

        </div>

      </div>
    </div>
  );
}

export default LeftSection;