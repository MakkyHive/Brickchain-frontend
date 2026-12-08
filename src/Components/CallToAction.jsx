
import { Link } from "react-router-dom";

function CallToAction() {
  return (
    <section className="cta-section">
      <div className="cta-content">
        <p className="section-eyebrow">YOUR NEXT OPPORTUNITY</p>

        <h2>
          Your next opportunity
          <br />
          <span>could be one discovery away.</span>
        </h2>

        <p>
          Explore properties, compare opportunities, and
          take the next step towards finding a space that
          matches your vision.
        </p>

        <div className="cta-actions">
          <Link to="#properties" className="cta-primary-btn">
            Explore properties <span>↗</span>
          </Link>

          <Link to="/add-property" className="cta-secondary-btn">
            List your property
          </Link>
        </div>
      </div>

      <div className="cta-decoration">
        <span>BC</span>
      </div>
    </section>
  );
}

export default CallToAction;
