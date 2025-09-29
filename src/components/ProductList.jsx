import React from 'react';
export default function ProductList() {
    return  <section className="py-5 text-center container">
          <div className="row py-lg-5">
            <div className="col-lg-6 col-md-8 mx-auto">
              <h1 className="fw-light">Featured Gaming Products</h1>
              <p className="lead text-body-secondary">
                Explore our best-selling gaming PCs, graphics cards, and
                accessories. Only the best for your ultimate gaming rig!
              </p>
              <p>
                <a href="#" className="btn btn-success my-2 m-2">
                  View All Products
                </a>
                <a href="#" className="btn btn-outline-dark my-2">
                  Custom Build
                </a>
              </p>
            </div>
          </div>
        </section>;
        }