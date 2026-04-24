import React from "react";

function CreateTicket() {
  const sections = [
    {
      id: "accountOpening",
      title: "Account Opening",
      items: [
        "How to open account?",
        "Documents required",
        "Account charges",
        "Minor",
        "Non Resident Indian (NRI)",
      ],
    },
    {
      id: "zerodhaAccount",
      title: "Your Zerodha Account",
      items: [
        "Your Profile",
        "Account modification",
        "Client Master Report (CMR) and DP",
        "Nomination",
        "Transfer and conversion of securities",
      ],
    },
    {
      id: "kite",
      title: "Kite",
      items: [
        "IPO",
        "Trading FAQs",
        "Margin Trading Facility (MTF)",
        "Charts and orders",
        "Alerts and Nudges",
        "General",
      ],
    },
    {
      id: "funds",
      title: "Funds",
      items: [
        "Add money",
        "Withdraw money",
        "Add bank accounts",
        "eMandates",
      ],
    },
    {
      id: "coin",
      title: "Coin",
      items: [
        "Mutual funds",
        "National Pension Scheme (NPS)",
        "Fixed Deposit (FD)",
        "Features on Coin",
        "Payments and Orders",
        "General",
      ],
    },
  ];

  return (
    <div className="container py-4 py-md-5">

      <h2 className="text-center mb-4 mb-md-5">
        Support Center
      </h2>

      <div className="accordion" id="supportAccordion">

        {sections.map((section, index) => (
          <div key={section.id} className="accordion-item mb-3 border rounded">

            <h2 className="accordion-header">
              <button
                className={`accordion-button ${index !== 0 ? "collapsed" : ""}`}
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#${section.id}`}
              >
                {section.title}
              </button>
            </h2>

            <div
              id={section.id}
              className={`accordion-collapse collapse ${
                index === 0 ? "show" : ""
              }`}
              data-bs-parent="#supportAccordion"
            >
              <div className="accordion-body">
                
                <ul className="list-unstyled mb-0">
                  {section.items.map((item, i) => (
                    <li key={i} className="mb-2 text-muted">
                      {item}
                    </li>
                  ))}
                </ul>

              </div>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}

export default CreateTicket;