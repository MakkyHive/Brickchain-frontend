
import { Link } from "react-router-dom";

function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Discover Properties",
      description:
        "Browse available property listings and explore opportunities across different locations.",
    },
    {
      number: "02",
      title: "Explore the Details",
      description:
        "Review property values, unit prices, availability and other important information.",
    },
    {
      number: "03",
      title: "Find Your Opportunity",
      description:
        "Compare the details, evaluate your options and identify properties that match your goals.",
    },
  ];

  return (
    <section className="how-section">
      <div className="how-heading">
        <p className="section-eyebrow">A SIMPLE EXPERIENCE</p>

        <h2>
          Your next opportunity,
          <br />
          <span>three steps away.</span>
        </h2>

        <p>
          We've made exploring real estate straightforward.
          Here's how to get started with BrickChain.
        </p>
      </div>

      <div className="how-steps">
        {steps.map((step, index) => (
          <article className="how-step" key={step.number}>
            <div className="how-step-top">
              <div className="how-step-number">
                {step.number}
              </div>

              {index !== steps.length - 1 && (
                <div className="how-connector"></div>
              )}
            </div>

            <h3>{step.title}</h3>

            <p>{step.description}</p>
          </article>
        ))}
      </div>

      <div className="how-bottom">
        <p>Ready to explore what's possible?</p>

        <Link to="#properties" className="how-cta">
          Explore properties <span>↗</span>
        </Link>
      </div>
    </section>
  );
}

export default HowItWorks;
