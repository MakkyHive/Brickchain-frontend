
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <p className="hero-eyebrow">
          REAL ESTATE, REIMAGINED
        </p>

        <h1>
          Discover spaces.
          <br />
          <span>Discover possibilities.</span>
        </h1>

        <p className="hero-description">
          Explore exceptional properties, discover valuable
          opportunities, and find the space that matches
          your vision with BrickChain.
        </p>

        <div className="hero-actions">
          <Link to="#properties" className="hero-primary-btn">
            Explore properties
          </Link>

          <Link to="/add-property" className="hero-secondary-btn">
            List a property
          </Link>
        </div>

        <div className="hero-note">
          <span className="hero-note-dot"></span>
          Discover real estate opportunities with confidence.
        </div>
      </div>

      <div className="hero-visual">
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200"
          alt="Modern luxury residential property"
          className="hero-image"
        />

        <div className="hero-image-overlay"></div>

        <div className="hero-image-label">
          <span>EXPLORE EXCEPTIONAL SPACES</span>
          <strong>Find your next opportunity.</strong>
        </div>
      </div>
    </section>
  );
}

export default Hero;
