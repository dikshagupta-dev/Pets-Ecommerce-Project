const Product_detail = () => {
    return(
     
 
 <>

   <div className="container">
  <div className="row">
    <div className="col-lg-2 col-md-2" />
    <div className="col-12 col-lg-8 col-md-8">
      <div className="product-view-container">
        <div className="product-images">
          <div className="main-image">
            <img
              src="assets/img/pet-image.jpg"
              alt="Main Product Image"
              id="mainImage"
            />
          </div>
          <div className="thumbnails">
            <img
              src="assets/img/gallery-image5.jpg"
              alt="Thumbnail 1"
              data-large="images/gallery-image5.jpg"
            />
            <img
              src="assets/img/gallery-image4.jpg"
              alt="Product Thumbnail 2"
              data-large="images/gallery-image4.jpg"
            />
            <img
              src="assets/img/gallery-image1.jpeg"
              alt="Product Thumbnail 3"
              data-large="images/gallery-image1.jpeg"
            />
          </div>
        </div>
        <div className="product-description">
          <h1>Waterless Dry Bath Shampoo Combo</h1>
          <p className="price">₹550.00</p>
          <p>
            This shampoo combo cleans, conditions, and keeps your pet's coat
            soft and smooth with Aloe Vera and Coconut. No rinse needed. 100 ML.
          </p>
          <ul className="product-details">
            <li>
              <strong>Brand:</strong> Pet Groom
            </li>
            <li>
              <strong>Item Form:</strong> Liquid
            </li>
            <li>
              <strong>Volume:</strong> 100 ML
            </li>
            <li>
              <strong>Target Species:</strong> Dog
            </li>
          </ul>
          <button className="add-to-cart-btn">Add to Cart</button>
          <button className="buy-now-btn">Buy Now</button>
        </div>
      </div>
      <div className=" col-lg-2 col-md-2" />
    </div>
  </div>
</div>






 
 
   
  </>


  );

};
export default Product_detail;
