import React from 'react';
export default function Footer() {
  return  <div className="container-fluid px-0">
          {" "}
          <footer
            className="py-4 border-top"
            style={{
              background: "linear-gradient(120deg,#181c24 70%,#00ff99 200%)",
              boxShadow: "0 0 24px #00ff99",
            }}
          >
            <div className="container">
              <div className="row align-items-center">
                <div className="col-md-6 mb-3 mb-md-0 text-center text-md-start">
                  <span
                    className="fw-bold"
                    style={{ color: "#00ff99", textShadow: "0 0 8px #00ff99" }}
                  >
                    Heathcliff Store
                  </span>{" "}
                  &copy; 2025. All rights reserved.
                  <br />
                  <small className="text-light">
                    <i className="fa-solid fa-envelope me-1 text-info"></i>{" "}
                    support@heathcliffstore.com
                    <span className="mx-2">|</span>
                    <i className="fa-solid fa-phone me-1 text-success"></i> +62
                    812-3456-7890
                  </small>
                  <div className="mt-2">
                    <a
                      href="#"
                      className="me-2"
                      title="Instagram"
                      style={{
                        color: "#ff3860",
                        fontSize: "1.5rem",
                        textShadow: "0 0 8px #ff3860",
                      }}
                    >
                      <i className="fa-brands fa-instagram"></i>
                    </a>
                    <a
                      href="#"
                      className="me-2"
                      title="Facebook"
                      style={{
                        color: "#00bfff",
                        fontSize: "1.5rem",
                        textShadow: "0 0 8px #00bfff",
                      }}
                    >
                      <i className="fa-brands fa-facebook"></i>
                    </a>
                    <a
                      href="#"
                      className="me-2"
                      title="Twitter"
                      style={{
                        color: "#ffe066",
                        fontSize: "1.5rem",
                        textShadow: "0 0 8px #ffe066",
                      }}
                    >
                      <i className="fa-brands fa-x-twitter"></i>
                    </a>
                    <a
                      href="#"
                      title="YouTube"
                      style={{
                        color: "#ff0000",
                        fontSize: "1.5rem",
                        textShadow: "0 0 8px #ff0000",
                      }}
                    >
                      <i className="fa-brands fa-youtube"></i>
                    </a>
                  </div>
                </div>
                <div className="col-md-6">
                  <ul className="nav justify-content-center justify-content-md-end">
                    <li className="nav-item">
                      <a
                        href="#"
                        className="nav-link px-2 text-light fw-bold"
                        style={{ textShadow: "0 0 4px #00ff99" }}
                      >
                        Home
                      </a>
                    </li>
                    <li className="nav-item">
                      <a
                        href="#team"
                        className="nav-link px-2 text-light fw-bold"
                        style={{ textShadow: "0 0 4px #00ff99" }}
                      >
                        Team
                      </a>
                    </li>
                    <li className="nav-item">
                      <a
                        href="#contact"
                        className="nav-link px-2 text-light fw-bold"
                        style={{ textShadow: "0 0 4px #00ff99" }}
                      >
                        Contact
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </footer>
        </div>;
}

        