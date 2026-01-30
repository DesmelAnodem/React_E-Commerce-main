
import React from "react";

const Home = () => {
  return (
    <section className="hero border-1 pb-3">
      <div className="card bg-dark text-white border-0 mx-3">
        {/* Hero Image */}
        <img
          className="card-img img-fluid"
          src={process.env.PUBLIC_URL + "/assets/main.png.jpg"}
          alt="Season Arrivals"
          style={{ maxHeight: "500px", objectFit: "cover" }}
        />

        {/* Overlay Content */}
        <div className="card-img-overlay d-flex align-items-center">
          <div className="container text-center">
            <h1 className="card-title display-4 fw-light">
              New Season Arrivals
            </h1>
            <p className="card-text fs-5 d-none d-sm-block">
              Discover the latest products from Cameroonian vendors —
              clothing, electronics, and food — all in one place.
            </p>
            <button className="btn btn-outline-light btn-lg mt-3">
              Shop Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
