import React from "react";

function Team() {
  return (
    <div className="container">

      {/* Heading */}
      <div className="row py-3 mt-4 mb-4 border-top">
        <h1 className="text-center fs-3 fs-md-2">People</h1>
      </div>

      {/* Top Section */}
      <div
        className="row py-3 text-muted align-items-center"
        style={{ lineHeight: "1.8" }}
      >
        <div className="col-12 col-md-5 text-center mb-4 mb-md-0">
          <img
            src="media/images/nithinKamath.jpg"
            className="img-fluid rounded-circle"
            style={{ width: "140px", height: "140px", objectFit: "cover" }}
            alt="Nithin Kamath"
          />
          <h4 className="mt-3">Nithin Kamath</h4>
          <h6 className="text-secondary">Founder, CEO</h6>
        </div>

        <div className="col-12 col-md-7 px-md-4">
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader.
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee (SMAC)
            and the Market Data Advisory Committee (MDAC).
          </p>
          <p>Playing basketball is his zen.</p>
          <p>
            Connect on{" "}
            <a href="#">Homepage</a> / <a href="#">TradingQnA</a> /{" "}
            <a href="#">Twitter</a>
          </p>
        </div>
      </div>

      {/* Team Grid */}
      <div className="row mt-4 text-center">

        {[ 
          {
            id: 1,
            name: "Nikhil Kamath",
            role: "Co-founder & CFO",
            img: "media/images/Nikhil Kamath.jpg",
            bio: "Nikhil is an experienced investor and heads financial planning."
          },
          {
            id: 2,
            name: "Dr. Kailash Nadh",
            role: "CTO",
            img: "media/images/Dr. Kailash Nadh.jpg",
            bio: "Kailash is the brain behind all technology at Zerodha."
          },
          {
            id: 3,
            name: "Venu Madhav",
            role: "COO",
            img: "media/images/Venu Madhav.jpg",
            bio: "Venu manages operations and compliance."
          },
          {
            id: 4,
            name: "Seema Patil",
            role: "Director",
            img: "media/images/Seema Patil.jpg",
            bio: "Seema leads quality and is a fitness enthusiast."
          },
          {
            id: 5,
            name: "Karthik Rangappa",
            role: "Chief of Education",
            img: "media/images/Karthik Rangappa.jpg",
            bio: "Karthik heads investor education initiatives."
          },
          {
            id: 6,
            name: "Austin Prakesh",
            role: "Director Strategy",
            img: "media/images/Austin Prakesh.jpg",
            bio: "Austin focuses on growth strategies."
          }
        ].map((member) => (
          <div key={member.id} className="col-12 col-sm-6 col-lg-4 mb-4">
            
            <div className="card border-0 shadow-sm h-100 p-3">
              <img
                src={member.img}
                className="mx-auto rounded-circle"
                style={{
                  width: "120px",
                  height: "120px",
                  objectFit: "cover",
                }}
                alt={member.name}
              />

              <h5 className="mt-3">{member.name}</h5>
              <h6 className="text-secondary">{member.role}</h6>

              <p
                className="mt-2 text-primary"
                data-bs-toggle="collapse"
                data-bs-target={`#bio${member.id}`}
                style={{ cursor: "pointer" }}
              >
                Bio ▼
              </p>

              <div className="collapse" id={`bio${member.id}`}>
                <p className="small">{member.bio}</p>
              </div>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}

export default Team;