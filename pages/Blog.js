import React from 'react';
import { Link } from 'react-router-dom/cjs/react-router-dom.min';



const Blog = () => {
  return (
   
    
<>

  <header className="header-image-all">
    <div className="overlay">
      <h1>Blog</h1>
    </div>
  </header>


  {/* Blog */}

  <section className="container my-5" id="blog">
    <h1 style={{ textAlign: "center" }} className="mb-5"></h1>
    <div className="row g-4">
      <div className="col-md-3 col-sm-6">
        <div className="blog-card">
          <img
            src="assets/img/blog-image1.jpeg"
            alt="Paw Cream"
            className="img-fluid"
          />
          <div className="card-content">
            <h3>Waterless Dry Bath Shampoo</h3>
            <p className="date">February 13, 2024 | No Comments</p>
            <p>
              A quick and easy solution to keep your pet fresh and clean without
              a traditional bath...
            </p>
            <Link to="/Blog-details" className="read-more">
            Read More →
            </Link>
          </div>
        </div>
      </div>
      <div className="col-md-3 col-sm-6">
        <div className="blog-card">
          <img
            src="assets/img/blog-image2.jpg"
            alt="Paw Cream"
            className="img-fluid"
          />
          <div className="card-content">
            <h3>Paw Cream with Shea Butter</h3>
            <p className="date">February 13, 2024 | No Comments</p>
            <p>
              We believe that trust is the foundation of every great grooming
              experien...
            </p>
            <Link to="/Blog-details" className="read-more">
            Read More →
            </Link>
          </div>
        </div>
      </div>
      <div className="col-md-3 col-sm-6">
        <div className="blog-card">
          <img
            src="assets/img/blog-image3.webp"
            alt="Paw Cream"
            className="img-fluid"
          />
          <div className="card-content">
            <h3>Deodorizer for Pets</h3>
            <p className="date">February 13, 2024 | No Comments</p>
            <p>
              A safe and effective deodorizer for dogs, cats, and other furry
              friends...
            </p>
            <Link to="/Blog-details" className="read-more">
            Read More →
            </Link>
          </div>
        </div>
      </div>
      <div className="col-md-3 col-sm-6">
        <div className="blog-card">
          <img
            src="assets/img/blog-image4.webp"
            alt="Paw Cream"
            className="img-fluid"
          />
          <div className="card-content">
            <h3>Tips to Make Your Dog Smell Good</h3>
            <p className="date">February 13, 2024 | No Comments</p>
            <p>
              Learn simple tricks to keep your pet smelling fresh and clean
              every day...
            </p>
            <Link to="/Blog-details" className="read-more">
            Read More →
            </Link>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* Blog end */}


  {/* Back to Top */}
  <a href="#" className="btn btn-primary py-3 fs-4 back-to-top">
    <i className="bi bi-arrow-up" />
  </a>
  {/* JavaScript Libraries */}
  {/* Template Javascript */}


</>
  );

};

export default Blog;
