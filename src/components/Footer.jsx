
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-light text-center text-dark mt-auto py-4 border-top">
      <div className="container">
        <p className="mb-2">
          Made with ❤️ by{" "}
          <a
            href="https://sahibsingh.dev"
            className="text-decoration-underline text-dark fw-bold"
            target="_blank"
            rel="noreferrer"
          >
            Anodem and Melvin
          </a>
        </p>
        <div>
          <a
            className="text-dark fs-4 mx-2"
            href="https://github.com/ssahibsingh"
            target="_blank"
            rel="noreferrer"
          >
            <i className="fab fa-github"></i>
          </a>
          <a
            className="text-dark fs-4 mx-2"
            href="https://linkedin.com/in/sahibsingh"
            target="_blank"
            rel="noreferrer"
          >
            <i className="fab fa-linkedin"></i>
          </a>
          <a
            className="text-dark fs-4 mx-2"
            href="mailto:contact@sahibsingh.dev"
          >
            <i className="fa fa-envelope"></i>
          </a>
        </div>
        <small className="text-muted d-block mt-3">
          © {new Date().getFullYear()} React E-Commerce. All rights reserved.
        </small>
      </div>
    </footer>
  );
};

export default Footer;
