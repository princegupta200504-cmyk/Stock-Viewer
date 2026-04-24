import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container d-flex flex-column justify-content-center align-items-center text-center" style={{ minHeight: "80vh" }}>
      
      {/* Big 404 */}
      <h1 className="display-1 fw-bold text-primary">404</h1>

      {/* Message */}
      <h3 className="mb-3">Page Not Found</h3>
      <p className="text-muted mb-4">
        Sorry, the page you are looking for doesn’t exist or has been moved.
      </p>

      {/* Button */}
      <Link to="/" className="btn btn-primary px-4 py-2">
        Go to Home
      </Link>

    </div>
  );
}

export default NotFound;