// Footer.js
import React from 'react';
import { Link } from 'react-router-dom/cjs/react-router-dom.min';


const Footer = () => {
  return (



<>
  {/* Footer Start */}
  <div className="container-fluid bg-light mt-5 py-5" id="contect">
    <div className="container pt-5">
      <div className="row ">
        <div className="col-lg-3 col-md-6">
          <a href="index.php" className="navbar-brand ms-lg-5">
            <h1 className="m-0 text-uppercase text-dark">
              <i className="bi bi-shop fs-1 text-primary me-3" />
              Pet Care
            </h1>
          </a>
          <h6 className="text-uppercase mt-4 mb-3">Follow Us</h6>
          <div className="d-flex">
            <a className="btn btn-outline-primary btn-square me-2" href="#">
              <i className="bi bi-twitter" />
            </a>
            <a className="btn btn-outline-primary btn-square me-2" href="#">
              <i className="bi bi-facebook" />
            </a>
            <a className="btn btn-outline-primary btn-square me-2" href="#">
              <i className="bi bi-linkedin" />
            </a>
            <a className="btn btn-outline-primary btn-square" href="#">
              <i className="bi bi-instagram" />
            </a>
          </div>
        </div>
        <div className="col-lg-3 col-md-6">
          <h5 className="text-uppercase border-start border-5 border-primary ps-3 mb-4">
            Quick Links
          </h5>
          <div className="d-flex flex-column justify-content-start">
            <a className="text-body mb-2" href="/index">
              <i className="bi bi-arrow-right text-primary me-2" />
              Home
            </a>
            <a className="text-body mb-2" href="/about">
              <i className="bi bi-arrow-right text-primary me-2" />
              About Us
            </a>
            <a className="text-body mb-2" href="/service">
              <i className="bi bi-arrow-right text-primary me-2" />
              Our Services
            </a>
            <a className="text-body mb-2" href="/blog">
              <i className="bi bi-arrow-right text-primary me-2" />
              Latest Blog
            </a>
            <a className="text-body" href="/contect-us">
              <i className="bi bi-arrow-right text-primary me-2" />
              Contact Us
            </a>
          </div>
        </div>
        <div className="col-lg-3 col-md-6">
          <h5 className="text-uppercase border-start border-5 border-primary ps-3 mb-4">
            Popular Links
          </h5>
          <div className="d-flex flex-column justify-content-start">
            <a className="text-body mb-2" href="/term-condition">
              <i className="bi bi-arrow-right text-primary me-2" />
              Term $ Condition
            </a>
            <a className="text-body mb-2" href="/privacy">
              <i className="bi bi-arrow-right text-primary me-2" />
              Privacy
            </a>
            <a className="text-body mb-2" href="/faq">
              <i className="bi bi-arrow-right text-primary me-2" />
              FAQs
            </a>
          </div>
        </div>
        <div className="col-lg-3 col-md-6">
          {/* <h6 class="text-uppercase mt-4 mb-3">Follow Us</h6>
              <div class="d-flex">
                  <a class="btn btn-outline-primary btn-square me-2" href="#"><i class="bi bi-twitter"></i></a>
                  <a class="btn btn-outline-primary btn-square me-2" href="#"><i class="bi bi-facebook"></i></a>
                  <a class="btn btn-outline-primary btn-square me-2" href="#"><i class="bi bi-linkedin"></i></a>
                  <a class="btn btn-outline-primary btn-square" href="#"><i class="bi bi-instagram"></i></a>
              </div> */}
          <h5 className="text-uppercase border-start border-5 border-primary ps-3 mb-4">
            Contect Us
          </h5>
          <p className="mb-2">
            <i className="bi bi-geo-alt text-primary me-2" />
            Deeptech Experties,Block-B/32-33,Ground floor, Sector-6,201301
          </p>
          <p className="mb-2">
            <i className="bi bi-envelope-open text-primary me-2" />
            <a
              href="mailto:info@deeptechexperties.com"
              className="email-link text-decoration-none"
            >
              info@deeptechexperties.com
            </a>
          </p>
          <p className="mb-0">
            <i className="bi bi-telephone text-primary me-2" />
            <a
              href="tel:+918076019886"
              className="phone-link text-decoration-none"
            >
              +91-8076019886
            </a>
          </p>
        </div>
        <div className="col-12 text-center text-body">
          <a className="text-body" href="">
            Terms &amp; Conditions
          </a>
          <span className="mx-1">|</span>
          <a className="text-body" href="">
            Privacy Policy
          </a>
          <span className="mx-1">|</span>
          <a className="text-body" href="">
            Customer Support
          </a>
          <span className="mx-1">|</span>
          <a className="text-body" href="">
            Payments
          </a>
          <span className="mx-1">|</span>
          <a className="text-body" href="">
            Help
          </a>
          <span className="mx-1">|</span>
          <a className="text-body" href="">
            FAQs
          </a>
        </div>
      </div>
    </div>
  </div>
  <div className="container-fluid bg-dark text-white-50 py-4">
    <div className="container">
      <div className="row ">
        <div className="col-md-6 text-center text-md-start">
          <p className="mb-md-0">
            ©{" "}
            <a className="text-white" href="#">
              Your Site Name
            </a>
            . All Rights Reserved.
          </p>
        </div>
        <div className="col-md-6 text-center text-md-end">
          <p className="mb-0">
            Designed by{" "}
            <a className="text-white" href="https://deeptechexpertise.com/">
              Deeptech Experties
            </a>
          </p>
        </div>
      </div>
    </div>
  </div>
  {/* Footer End */}
  {/* Back to Top */}
  {/* <a href="#" class="btn btn-primary py-3 fs-4 back-to-top"><i class="bi bi-arrow-up"></i></a> */}
  {/* JavaScript Libraries */}
  {/* Template Javascript */}



</>

  );
};

export default Footer;

