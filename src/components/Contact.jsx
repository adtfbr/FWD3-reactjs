import React from 'react';
export default function Contact() {
  return <section
          id="contact"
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
              Contact Us
            </h2>
            <div className="row justify-content-center">
              <div className="col-md-6">
                <form
                  className="p-4 p-md-5 border-0 rounded-4 shadow-lg"
                  style={{
                    background: "#23272f",
                    boxShadow: "0 0 24px #00ff99",
                  }}
                >
                  <div className="mb-3">
                    <label
                      htmlFor="name"
                      className="form-label text-light fw-bold"
                    >
                      <i className="fa-solid fa-user me-2 text-success"></i>Name
                    </label>
                    <input
                      type="text"
                      className="form-control bg-dark text-light border-success"
                      id="name"
                      placeholder="Your Name"
                      required
                      style={{ boxShadow: "0 0 8px #00ff99" }}
                    />
                  </div>
                  <div className="mb-3">
                    <label
                      htmlFor="email"
                      className="form-label text-light fw-bold"
                    >
                      <i className="fa-solid fa-envelope me-2 text-info"></i>
                      Email
                    </label>
                    <input
                      type="email"
                      className="form-control bg-dark text-light border-info"
                      id="email"
                      placeholder="you@email.com"
                      required
                      style={{ boxShadow: "0 0 8px #00bfff" }}
                    />
                  </div>
                  <div className="mb-3">
                    <label
                      htmlFor="message"
                      className="form-label text-light fw-bold"
                    >
                      <i className="fa-solid fa-message me-2 text-warning"></i>
                      Message
                    </label>
                    <textarea
                      className="form-control bg-dark text-light border-warning"
                      id="message"
                      rows="4"
                      placeholder="Type your message..."
                      required
                      style={{ boxShadow: "0 0 8px #ffe066" }}
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="btn w-100 fw-bold"
                    style={{
                      background: "linear-gradient(90deg,#00ff99,#00bfff)",
                      color: "#181c24",
                      boxShadow: "0 0 12px #00ff99",
                      fontSize: "1.1rem",
                    }}
                  >
                    <i className="fa-solid fa-paper-plane me-2"></i>Send Message
                  </button>
                </form>
                <div className="mt-4 text-center text-light">
                  <p className="mb-1">
                    <i className="fa-solid fa-envelope me-2 text-info"></i>
                    <strong>Email:</strong> support@heathcliffstore.com
                  </p>
                  <p className="mb-1">
                    <i className="fa-solid fa-phone me-2 text-success"></i>
                    <strong>Phone:</strong> +62 812-3456-7890
                  </p>
                  <p className="mb-0">
                    <i className="fa-solid fa-location-dot me-2 text-danger"></i>
                    <strong>Address:</strong> Jl. Gaming No. 123, Jakarta
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>;
}