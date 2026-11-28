import React from "react";
import { Link } from "react-router-dom/cjs/react-router-dom.min";

const Dog_food = () => {
  return(
   
   


<>
  <main>
    <button className="filter-toggle" onclick="toggleFilters()">
      Filter
    </button>
    <section className="filters" id="filters">
      <h2>Filter By</h2>
      <ul>
        <li>
          <Link to="dog-food">
            <button>Dog Foods</button>
          </Link>
        </li>
        <li>
          <a href="dog-accessories.js">
            <button>Dog Accessories</button>
          </a>
        </li>
        <li>
          <a href="dog-clothes.php">
            <button>Clothes for Dogs</button>
          </a>
        </li>
        <li>
          <a href="dog-cleaning.php">
            <button>Cleaning &amp; Deodorizers</button>
          </a>
        </li>
        <li>
          <a href="dog-health.php">
            <button>Dog Health and Wellness</button>
          </a>
        </li>
        <li>
          <a href="dog-toy.php">
            <button>Dog toys</button>
          </a>
        </li>
        <li>
          <a href="dog-pharmacy.php">
            <button>Pharmacy</button>
          </a>
        </li>
        <li>
          <a href="dogs-food.php">
            <button>Hygiene and training</button>
          </a>
        </li>
      </ul>
    </section>
    <section className="products">
      <div className="sort-bar"></div>
      <div className="product-grid">
        <a href="test2.php" className="product-card">
          <img
            src="assets/img/dog-food.webp"
            alt="Jerhigh Meat As Meals Salmon Recipe"
          />
          <h3>JERHIGH</h3>
          <p>Jerhigh Meat As Meals Salmon Recipe Soft Dog Food - 500 gm</p>
          <div className="price">
            <span className="old-price">₹1099.00</span>
            <span className="new-price">₹989.00</span>{" "}
            <span className="discount">| 10% OFF</span>
          </div>
        </a>
        <a href="test2.php" className="product-card">
          <img
            src="assets/img/dog-food.webp"
            alt="Jerhigh Gold Chicken Breast Sliced"
          />
          <h3>JERHIGH</h3>
          <p>Jerhigh Gold Chicken Breast Sliced Dog Treat 250 gm</p>
          <div className="price">
            <span className="old-price">₹899.00</span>
            <span className="new-price">₹809.00</span>{" "}
            <span className="discount">| 10% OFF</span>
          </div>
        </a>
        <a href="test2.php" className="product-card">
          <img
            src="assets/img/dog-food.webp"
            alt="Applod Milk Dog & Puppy Biscuit"
          />
          <h3>APPLOD</h3>
          <p>Applod Milk Dog &amp; Puppy Biscuit With Collagen</p>
          <div className="price">
            <span className="old-price">₹299.00</span>
            <span className="new-price">₹269.00</span>{" "}
            <span className="discount">| 10% OFF</span>
          </div>
        </a>
        {/* Add more product cards as needed */}
        <a href="test2.php" className="product-card">
          <img
            src="assets/img/dog-food.webp"
            alt="Applod Milk Dog & Puppy Biscuit"
          />
          <h3>APPLOD</h3>
          <p>Applod Milk Dog &amp; Puppy Biscuit With Collagen</p>
          <div className="price">
            <span className="old-price">₹299.00</span>
            <span className="new-price">₹269.00</span>{" "}
            <span className="discount">| 10% OFF</span>
          </div>
        </a>
        <a href="test2.php" className="product-card">
          <img
            src="assets/img/dog-food.webp"
            alt="Applod Milk Dog & Puppy Biscuit"
          />
          <h3>APPLOD</h3>
          <p>Applod Milk Dog &amp; Puppy Biscuit With Collagen</p>
          <div className="price">
            <span className="old-price">₹299.00</span>
            <span className="new-price">₹269.00</span>{" "}
            <span className="discount">| 10% OFF</span>
          </div>
        </a>
        <a href="test2.php" className="product-card">
          <img
            src="assets/img/dog-food.webp"
            alt="Applod Milk Dog & Puppy Biscuit"
          />
          <h3>APPLOD</h3>
          <p>Applod Milk Dog &amp; Puppy Biscuit With Collagen</p>
          <div className="price">
            <span className="old-price">₹299.00</span>
            <span className="new-price">₹269.00</span>{" "}
            <span className="discount">| 10% OFF</span>
          </div>
        </a>
        <a href="test2.php" className="product-card">
          <img
            src="assets/img/dog-food.webp"
            alt="Applod Milk Dog & Puppy Biscuit"
          />
          <h3>APPLOD</h3>
          <p>Applod Milk Dog &amp; Puppy Biscuit With Collagen</p>
          <div className="price">
            <span className="old-price">₹299.00</span>
            <span className="new-price">₹269.00</span>{" "}
            <span className="discount">| 10% OFF</span>
          </div>
        </a>
        <a href="test2.php" className="product-card">
          <img
            src="assets/img/dog-food.webp"
            alt="Applod Milk Dog & Puppy Biscuit"
          />
          <h3>APPLOD</h3>
          <p>Applod Milk Dog &amp; Puppy Biscuit With Collagen</p>
          <div className="price">
            <span className="old-price">₹299.00</span>
            <span className="new-price">₹269.00</span>{" "}
            <span className="discount">| 10% OFF</span>
          </div>
        </a>
        <a href="test2.php" className="product-card">
          <img
            src="assets/img/dog-food.webp"
            alt="Applod Milk Dog & Puppy Biscuit"
          />
          <h3>APPLOD</h3>
          <p>Applod Milk Dog &amp; Puppy Biscuit With Collagen</p>
          <div className="price">
            <span className="old-price">₹299.00</span>
            <span className="new-price">₹269.00</span>{" "}
            <span className="discount">| 10% OFF</span>
          </div>
        </a>
      </div>
    </section>
  </main>
  
</>




  );

};
export default Dog_food;
