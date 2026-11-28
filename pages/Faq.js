import React from 'react';

const Faq = () => {
  return (
   
    
<>


  <header className="header">
    <div className="overlay">
      <h1>FAQs</h1>
    </div>
  </header>

  
  {/* FAQ Section */}
  <section className="container my-5">
    <div className="accordion" id="faqAccordion">
      {/* Question 1 */}
      <div className="accordion-item">
        <h2 className="accordion-header" id="headingOne">
          <button
            className="accordion-button"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapseOne"
            aria-expanded="true"
            aria-controls="collapseOne"
          >
            How often should I bathe my pet?
          </button>
        </h2>
        <div
          id="collapseOne"
          className="accordion-collapse collapse show"
          aria-labelledby="headingOne"
          data-bs-parent="#faqAccordion"
        >
          <div className="accordion-body">
            It depends on the type of pet and their lifestyle. Dogs, for
            example, typically need a bath every 4-6 weeks. However, active pets
            that get dirty more frequently may need more frequent baths.
          </div>
        </div>
      </div>
      {/* Question 2 */}
      <div className="accordion-item">
        <h2 className="accordion-header" id="headingTwo">
          <button
            className="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapseTwo"
            aria-expanded="false"
            aria-controls="collapseTwo"
          >
            What food is best for my pet?
          </button>
        </h2>
        <div
          id="collapseTwo"
          className="accordion-collapse collapse"
          aria-labelledby="headingTwo"
          data-bs-parent="#faqAccordion"
        >
          <div className="accordion-body">
            It's essential to choose food that suits your pet’s breed, age, and
            health conditions. Consult with a veterinarian to determine the best
            diet for your pet.
          </div>
        </div>
      </div>
      {/* Question 3 */}
      <div className="accordion-item">
        <h2 className="accordion-header" id="headingThree">
          <button
            className="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapseThree"
            aria-expanded="false"
            aria-controls="collapseThree"
          >
            How can I train my dog effectively?
          </button>
        </h2>
        <div
          id="collapseThree"
          className="accordion-collapse collapse"
          aria-labelledby="headingThree"
          data-bs-parent="#faqAccordion"
        >
          <div className="accordion-body">
            Consistency is key. Use positive reinforcement techniques, such as
            treats and praise, to encourage good behavior. Patience and regular
            practice are essential for effective training.
          </div>
        </div>
      </div>
      {/* Question 4 */}
      <div className="accordion-item">
        <h2 className="accordion-header" id="headingFour">
          <button
            className="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapseFour"
            aria-expanded="false"
            aria-controls="collapseFour"
          >
            What vaccinations does my pet need?
          </button>
        </h2>
        <div
          id="collapseFour"
          className="accordion-collapse collapse"
          aria-labelledby="headingFour"
          data-bs-parent="#faqAccordion"
        >
          <div className="accordion-body">
            Vaccination requirements vary based on the pet’s age, species, and
            location. Common vaccines include rabies, parvovirus, and distemper
            for dogs, and rabies and feline leukemia for cats. Consult your
            veterinarian for a customized vaccination schedule.
          </div>
        </div>
      </div>
      {/* Question 5 */}
      <div className="accordion-item">
        <h2 className="accordion-header" id="headingFive">
          <button
            className="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapseFive"
            aria-expanded="false"
            aria-controls="collapseFive"
          >
            How do I groom my pet at home?
          </button>
        </h2>
        <div
          id="collapseFive"
          className="accordion-collapse collapse"
          aria-labelledby="headingFive"
          data-bs-parent="#faqAccordion"
        >
          <div className="accordion-body">
            To groom your pet at home, use a pet-safe shampoo, brush regularly,
            and trim their nails carefully. Make sure to brush their teeth and
            clean their ears to maintain overall hygiene.
          </div>
        </div>
      </div>
      {/* Question 6 */}
      <div className="accordion-item">
        <h2 className="accordion-header" id="headingSix">
          <button
            className="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapseSix"
            aria-expanded="false"
            aria-controls="collapseSix"
          >
            How do I handle my pet's anxiety?
          </button>
        </h2>
        <div
          id="collapseSix"
          className="accordion-collapse collapse"
          aria-labelledby="headingSix"
          data-bs-parent="#faqAccordion"
        >
          <div className="accordion-body">
            Pets can experience anxiety for various reasons, such as loud noises
            or separation from owners. Create a safe space for them, use calming
            products like pheromone sprays, and consult with a veterinarian for
            advice if the anxiety persists.
          </div>
        </div>
      </div>
      {/* Question 7 */}
      <div className="accordion-item">
        <h2 className="accordion-header" id="headingSeven">
          <button
            className="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapseSeven"
            aria-expanded="false"
            aria-controls="collapseSeven"
          >
            What is the best way to exercise my pet?
          </button>
        </h2>
        <div
          id="collapseSeven"
          className="accordion-collapse collapse"
          aria-labelledby="headingSeven"
          data-bs-parent="#faqAccordion"
        >
          <div className="accordion-body">
            Exercise needs depend on your pet’s breed and energy level. Dogs
            enjoy walks, runs, and fetch, while cats benefit from interactive
            toys and climbing structures. Regular exercise helps maintain a
            healthy weight and prevents boredom.
          </div>
        </div>
      </div>
    </div>
  </section>





</>
  );

};

export default Faq;
