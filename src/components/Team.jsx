import React from 'react';
export default function Team() {
  return <section
          id="team"
          className="py-5"
          style={{
            background: "linear-gradient(120deg,#181c24 70%,#00ff99 200%)",
          }}
        >
          <div className="container">
            <h2
              className="text-center mb-5 fw-bold"
              style={{ color: "#00ff99", textShadow: "0 0 12px #00ff99" }}
            >
              Meet Our Team
            </h2>
            <div className="row justify-content-center">
              <div className="col-md-4 mb-4">
                <div
                  className="card h-100 shadow-lg text-center border-0"
                  style={{
                    background: "#23272f",
                    boxShadow: "0 0 24px #00ff99",
                  }}
                >
                  <img
                    src="https://api.dicebear.com/7.x/bottts/svg?seed=aditya&backgroundColor=181c24,00ff99&radius=50"
                    className="card-img-top mx-auto mt-4 mb-2 rounded-circle border border-3 border-success"
                    alt="Team 1"
                    style={{
                      width: "120px",
                      height: "120px",
                      objectFit: "cover",
                      boxShadow: "0 0 16px #00ff99",
                    }}
                  />
                  <div className="card-body">
                    <h5
                      className="card-title fw-bold"
                      style={{
                        color: "#00ff99",
                        textShadow: "0 0 8px #00ff99",
                      }}
                    >
                      Aditya Febriadi
                    </h5>
                    <p className="card-text text-light">Founder & PC Builder</p>
                    <p className="text-success small">
                      "Passionate about building the best gaming rigs for every
                      gamer."
                    </p>
                  </div>
                </div>
              </div>
              </div>
            </div>
        </section>;
}