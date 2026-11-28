import React from 'react';




const About = () => {
  return (
   
    <>
 
 <header className="header">
    <div className="overlay">
      <h1>Blog</h1>
    </div>
  </header>

 
  <section className="about-us">


    <div className="about-header">
      <h1>About Us: PetGroom</h1>
      <p>
        Welcome to PetGroom, your trusted destination for premium pet grooming
        products. Established in 2023, PetGroom has swiftly emerged as a go-to
        brand for pet owners seeking top-quality solutions for their furry
        companions' hygiene needs. Our commitment to excellence and passion for
        pets drive us to deliver products that prioritize both effectiveness and
        safety.
      </p>
      <p>
        At PetGroom, we understand the deep bond between pets and their owners.
        That’s why we strive to provide meticulously crafted grooming essentials
        that not only enhance your pet’s appearance but also promote their
        overall well-being. From gentle shampoos to specialized hygiene
        products, we offer a comprehensive range designed to cater to the
        diverse needs of various breeds and species.
      </p>
      <p>
        What sets PetGroom apart is our dedication to using high-quality
        ingredients that are gentle on your pet’s skin and coat. We prioritize
        formulations that are free from harsh chemicals, ensuring a safe and
        comfortable grooming experience for your beloved companion. Our products
        undergo rigorous testing to uphold the highest standards of quality and
        efficacy.
      </p>
    </div>
    <div className="about-images">
      <div className="image-container">
        <img src="assets/img/about-us-image.png" alt="Happy dog after grooming" />
      </div>
      <div className="text-container">
        <h2>The Pet Groom Store for All Your Furry Friends</h2>
        <p>
          Located in the vibrant city of Noida, our registered office at B-49,
          Sector-2 serves as the heart of our operations. From here, we oversee
          every aspect of our product development, distribution, and customer
          service, ensuring that each interaction with PetGroom reflects our
          commitment to excellence.
        </p>
        <p>
          Whether you're a seasoned pet parent or a first-time owner, PetGroom
          is here to support you on your journey towards providing the best care
          for your furry friend. Join the PetGroom family today and experience
          the difference that premium grooming products can make in enhancing
          the health and happiness of your pet.
        </p>
        <p>
          Thank you for choosing PetGroom – where every pet deserves to look and
          feel their best.
        </p>
      </div>
    </div>
  </section>



  
  {/* Meet Our Pets Section */}
  <section className="pets-section">
    <div className="container">
      <h2 className="text-center">Meet the Pets Behind Pawfect Products</h2>
      <div className="row justify-content-center mt-4">
        <div className="col-md-4 col-sm-6 mb-4">
          <div className="pet-card">
            <img src="assets/img/gallery-new3.jpeg" alt="Pet 1" />
            <h5>Buddy</h5>
            <p>
              Our Chief Play Officer, Buddy is a golden retriever who tests all
              the toys for durability and fun!
            </p>
          </div>
        </div>
        <div className="col-md-4 col-sm-6 mb-4">
          <div className="pet-card">
            <img src="assets/img/gallery-new3.jpeg" alt="Pet 2" />
            <h5>Luna</h5>
            <p>
              Luna, our Product Quality Tester, ensures every treat is tasty and
              nutritious. She never settles for less!
            </p>
          </div>
        </div>
        <div className="col-md-4 col-sm-6 mb-4">
          <div className="pet-card">
            <img src="assets/img/gallery-new3.jpeg" alt="Pet 3" />
            <h5>Max</h5>
            <p>
              Max is our Sleep Expert and Comfort Specialist, making sure our
              beds are cozy for pets of all sizes.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* Testimonials Section */}
  <section className="testimonials-section">
    <div className="container">
      <h2>What Our Customers Are Saying</h2>
      <div className="row justify-content-center mt-4">
        <div className="col-md-6 mb-4">
          <img src="assets/img/gallery-new3.jpeg" alt="Pet 2" />
          <p className="quote-icon">“</p>
          <p>
            I couldn’t be happier with Pawfect Products. Their toys are durable,
            and my dog Buddy absolutely loves them! Highly recommended.
          </p>
          <p>
            <strong>- Sarah P., Dog Owner</strong>
          </p>
        </div>
        <div className="col-md-6 mb-4">
          <img src="assets/img/gallery-new3.jpeg" alt="Pet 2" />
          <p className="quote-icon">“</p>
          <p>
            The quality of their treats is unmatched! Knowing they’re healthy
            for my cat Luna gives me peace of mind. She can’t get enough!
          </p>
          <p>
            <strong>- Michael R., Cat Lover</strong>
          </p>
        </div>
      </div>
    </div>
  </section>





  {/* Back to Top */}
  <a href="#" className="btn btn-primary py-3 fs-4 back-to-top">
    <i className="bi bi-arrow-up" />
  </a>
  {/* JavaScript Libraries */}
  {/* Template Javascript */}
</>

  
  );
};

export default About;
