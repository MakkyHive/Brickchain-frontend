
import { Link } from "react-router-dom";

function FeaturedProperties({ properties }) {
  const featured = properties.slice(0, 3);

  const formatNumber = (value) =>
    Number(value).toLocaleString();

  return (
    <section className="featured-section" id="featured">
      <div className="featured-heading">
        <div>
          <p className="section-eyebrow">CURATED OPPORTUNITIES</p>
          <h2>Featured properties</h2>
          <p className="featured-intro">
            Explore selected properties and discover what
            makes each opportunity unique.
          </p>
        </div>

        <a href="#properties" className="featured-view-all">
          Explore all properties <span>↗</span>
        </a>
      </div>

      {featured.length > 0 ? (
        <div className="featured-grid">
          {featured.map((property) => (
            <Link
              to={`/properties/${property.id}`}
              className="featured-card"
              key={property.id}
            >
              <div className="featured-image-wrap">
                {property.image_url ? (
                  <img
                    src={property.image_url}
                    alt={property.title}
                    className="featured-image"
                  />
                ) : (
                  <div className="featured-image-placeholder">
                    <span>BRICKCHAIN</span>
                  </div>
                )}

                <span className={`featured-status ${property.status}`}>
                  {property.status}
                </span>
              </div>

              <div className="featured-card-content">
                <p className="featured-location">
                  {property.location}
                </p>

                <h3>{property.title}</h3>

                <p className="featured-description">
                  {property.description}
                </p>

                <div className="featured-card-bottom">
                  <div>
                    <span>Price per unit</span>
                    <strong>
                      {formatNumber(property.unit_price)}
                    </strong>
                  </div>

                  <div className="featured-arrow">
                    ↗
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="featured-empty">
          No properties are available yet.
        </p>
      )}
    </section>
  );
}

export default FeaturedProperties;
