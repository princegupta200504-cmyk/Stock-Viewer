import React from "react";

function Hero() {
  return (
    <div className="container">
      
      {/* Heading */}
      <div className="row py-4 py-md-5 mt-4 mt-md-5 mb-4 mb-md-5">
        <h1 className="fs-5 fs-md-3 text-center px-3">
          We pioneered the discount broking model in India.
          <br />
          Now, we are breaking ground with our technology.
        </h1>
      </div>

      {/* Content */}
      <div
        className="row py-4 py-md-5 border-top text-muted"
        style={{ lineHeight: "1.8" }}
      >
        
        {/* Left Column */}
        <div className="col-12 col-md-6 px-3 px-md-5 mb-4 mb-md-0">
          <p>
            We kick-started operations on the 15th of August, 2010 with the goal
            of breaking all barriers that traders and investors face in India in
            terms of cost, support, and technology.
          </p>

          <p>
            Today, our disruptive pricing models and in-house technology have
            made us the biggest stock broker in India.
          </p>

          <p>
            Over 1.6+ crore clients place billions of orders every year through
            our powerful ecosystem of investment platforms.
          </p>
        </div>

        {/* Right Column */}
        <div className="col-12 col-md-6 px-3 px-md-5">
          <p>
            In addition, we run a number of popular open online educational and
            community initiatives to empower retail traders and investors.
          </p>

          <p>
            <a href="#" style={{ textDecoration: "none" }}>
              Rainmatter
            </a>{" "}
            , our fintech fund and incubator, has invested in several fintech
            startups.
          </p>

          <p>
            We are always up to something new every day. Catch up on the latest
            updates on our blog.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Hero;