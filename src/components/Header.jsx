import React from 'react';
import {Link} from 'react-router-dom'

const Header = () => {
  return (
   
   <>

  {/* Topbar Start */}
  <div className="container-fluid border-bottom d-none d-lg-block">
    <div className="row gx-0">
      <div className="col-lg-4 text-center py-2">
        <div className="d-inline-flex align-items-center">
          <i className="bi bi-geo-alt fs-1 text-primary me-3" />
          <div className="text-start">
            <h6 className="text-uppercase mb-1">Our Office</h6>
            <span>
              Deeptech Experties,Block-B/32-33,Ground floor, Sector-6,201301
            </span>
          </div>
        </div>
      </div>
      <div className="col-lg-4 text-center border-start border-end py-2">
        <Link
          to="/mailto:info@deeptechexperties.com"
          className="email-link text-decoration-none"
        >
          <div className="d-inline-flex align-items-center">
            <i className="bi bi-envelope-open fs-1 text-primary me-3" />
            <div className="text-start">
              <h6 className="text-uppercase mb-1">Email Us</h6>
              <span>info@deeptechexperties.com</span>
            </div>
          </div>
        </Link>
      </div>
      <div className="col-lg-4 text-center py-2">
        <Link to="/tel:+918076019886" className="phone-link text-decoration-none">
          <div className="d-inline-flex align-items-center">
            <i className="bi bi-phone-vibrate fs-1 text-primary me-3" />
            <div className="text-start">
              <h6 className="text-uppercase mb-1">Call Us</h6>
              <span>+91-8076019886</span>
            </div>
          </div>
        </Link>
      </div>
    </div>
  </div>
  {/* Topbar End */}
  {/* Navbar Start */}
  <nav className="navbar navbar-expand-lg bg-white navbar-light shadow-sm py-3 py-lg-0 px-3 px-lg-0">
    <Link to="/" className="navbar-brand ms-lg-5">
      <h1 className="m-0 text-uppercase text-dark">
        <i className="bi bi-shop fs-1 text-primary me-3" />
        Pet Care
      </h1>
    </Link>
    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarCollapse"
    >
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarCollapse">
      <div className="navbar-nav ms-auto py-0">
        <Link  to="/index" className="nav-item nav-link active">
          Home
        </Link>
        <Link  to="/about" className="nav-item nav-link">
          About
        </Link>
        <Link to="/service" className="nav-item nav-link">
          Service
        </Link>



        
  <button
    className="navbar-toggler"
    type="button"
    data-bs-toggle="collapse"
    data-bs-target="#navbarNav"
    aria-controls="navbarNav"
    aria-expanded="false"
    aria-label="Toggle navigation"
  >
    <span className="navbar-toggler-icon" />
  </button>
  <div className="collapse navbar-collapse" id="navbarNav">
    <ul className="navbar-nav">
      <li className="nav-item dropdown">
        <a
          className="nav-link dropdown-toggle"
          href="#"
          id="navbarDropdown"
          role="button"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          Product
        </a>
        <div className="dropdown-menu" aria-labelledby="navbarDropdown">
          <div className="row">
            {/* Column 1 */}  
            <div className="col-md-4">
              <a className="dropdown-item" href="dog-food">
                Dogs 
              </a>
              <a className="dropdown-item" href="cat_food.js">
                Cats
              </a>
              <a className="dropdown-item" href="birds-food.php">
                Birds
              </a>
            </div>
            {/* Column 2 */}
            <div className="col-md-4">
              <a className="dropdown-item" href="#">
                Fish
              </a>
              <a className="dropdown-item" href="#">
                Rabbit
              </a>
              <a className="dropdown-item" href="#">
                Fish
              </a>
            </div>
            {/* Column 3 */}
            <div className="col-md-4">
              <a className="dropdown-item" href="#">
                Item 7
              </a>
              <a className="dropdown-item" href="#">
                Item 8
              </a>
              <a className="dropdown-item" href="#">
                Item 9
              </a>
            </div>
          </div>
        </div>
      </li>
    </ul>
  </div>







        <Link to="/blog" className="nav-item nav-link">
          Blog
        </Link>
        <Link to="/contect-us" className="nav-item nav-link">
          Contact Us
        </Link>
       
        <Link
          to="/login"
          className="nav-item nav-link nav-contact bg-primary text-white px-5 ms-lg-5"
        >
          Login <i className="bi bi-arrow-right" />
        </Link>
      </div>
    </div>
  </nav>
  {/* Navbar End */}
</>

  );
};

export default Header;





