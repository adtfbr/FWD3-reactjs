    import React from 'react';
    export default function Header() {
        
        return  <header
          className="d-flex flex-wrap align-items-center justify-content-center justify-content-md-between py-3 shadow-lg"
          style={{
            background: "#181c24",
            borderBottom: "2px solid #00ff99",
            paddingLeft: "3vw",
            paddingRight: "3vw",
          }}
        >
          <div className="col-md-3 mb-2 mb-md-0 d-flex align-items-center">
            <a
              href="/"
              className="d-inline-flex align-items-center text-decoration-none"
              style={{
                color: "#00ff99",
                fontWeight: 700,
                fontSize: "2rem",
                letterSpacing: "2px",
                textShadow: "0 0 8px #00ff99, 0 0 2px #fff",
              }}
            >
              <i
                className="fa-solid fa-gamepad fa-2xl me-2"
                style={{
                  color: "#00ff99",
                  filter: "drop-shadow(0 0 6px #00ff99)",
                }}
              ></i>
              Heathcliff Store
            </a>
          </div>
          <ul className="nav col-12 col-md-auto mb-2 justify-content-center mb-md-0">
            <li>
              <a
                href="#"
                className="nav-link px-3 text-light fw-bold"
                style={{ fontSize: "1.1rem", transition: "color 0.2s" }}
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#"
                className="nav-link px-3 text-light fw-bold"
                style={{ fontSize: "1.1rem", transition: "color 0.2s" }}
              >
                Book
              </a>
            </li>
            <li>
              <a
                href="#team"
                className="nav-link px-3 text-light fw-bold"
                style={{ fontSize: "1.1rem", transition: "color 0.2s" }}
              >
                Team
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="nav-link px-3 text-light fw-bold"
                style={{ fontSize: "1.1rem", transition: "color 0.2s" }}
              >
                Contact
              </a>
            </li>
          </ul>
          <div className="col-md-3 text-end d-flex justify-content-end align-items-center gap-2">
            <button
              type="button"
              className="btn btn-outline-light border-2"
              style={{
                borderColor: "#00ff99",
                color: "#00ff99",
                fontWeight: 600,
                boxShadow: "0 0 8px #00ff99",
              }}
            >
              Login
            </button>
            <button
              type="button"
              className="btn"
              style={{
                background: "linear-gradient(90deg,#00ff99,#00bfff)",
                color: "#181c24",
                fontWeight: 700,
                boxShadow: "0 0 8px #00ff99",
              }}
            >
              Register
            </button>
          </div>
        </header>;
    }