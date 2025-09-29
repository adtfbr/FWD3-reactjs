    import React from 'react';
    export default function Hero() {
        
        return  <div
          className="container-fluid px-0"
          style={{
            background: "linear-gradient(120deg,#181c24 70%,#00ff99 200%)",
            minHeight: 420,
            boxShadow: "0 0 32px #00ff99",
          }}
        >
          <div className="container py-5">
            <div className="row align-items-center">
              <div className="col-lg-7 p-3 p-lg-5 pt-lg-3">
                <h1
                  className="display-2 fw-bold lh-1 mb-4"
                  style={{
                    color: "#00ff99",
                    textShadow: "0 0 16px #00ff99, 0 0 2px #fff",
                  }}
                >
                  Welcome to{" "}
                  <span
                    style={{ color: "#fff", textShadow: "0 0 8px #00ff99" }}
                  >
                    Heathcliff Store
                  </span>
                </h1>
                <p
                  className="lead mb-4"
                  style={{
                    color: "#baffea",
                    fontSize: "1.5rem",
                    textShadow: "0 0 4px #00ff99",
                  }}
                >
                  Your one-stop shop for the ultimate{" "}
                  <span style={{ color: "#00bfff", fontWeight: 700 }}>
                    PC gaming
                  </span>{" "}
                  experience! Discover the latest gaming PCs, high-performance
                  components, and exclusive accessories to level up your setup.
                </p>
                <div className="d-flex gap-3 mb-4">
                  <button
                    type="button"
                    className="btn btn-lg fw-bold"
                    style={{
                      background: "linear-gradient(90deg,#00ff99,#00bfff)",
                      color: "#181c24",
                      boxShadow: "0 0 12px #00ff99",
                      fontSize: "1.2rem",
                    }}
                  >
                    <i className="fa-solid fa-cart-shopping me-2"></i> Shop Now
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-light btn-lg px-4 fw-bold"
                    style={{
                      borderColor: "#00ff99",
                      color: "#00ff99",
                      fontSize: "1.2rem",
                      boxShadow: "0 0 8px #00ff99",
                    }}
                  >
                    <i className="fa-solid fa-circle-info me-2"></i> Learn More
                  </button>
                </div>
              </div>
              <div className="col-lg-5 text-center">
                <img
                  className="rounded-4 border border-3 border-success shadow-lg"
                  src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=720&q=80"
                  alt="Gaming PC Setup"
                  width="100%"
                  style={{ maxWidth: 420, boxShadow: "0 0 32px #00ff99" }}
                />
              </div>
            </div>
          </div>
        </div>;
    }