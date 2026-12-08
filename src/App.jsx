
import { useEffect, useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import "./App.css";
import PropertyDetails from "./pages/PropertyDetails";
import AddProperty from "./pages/AddProperty";
import Hero from "./Components/Hero";
import PlatformOverview from "./Components/PlatformOverview";
import FeaturedProperties from "./Components/FeaturedProperties";
import WhyBrickChain from "./Components/WhyBrickChain";
import HowItWorks from "./Components/HowItWorks";
import CallToAction from "./Components/CallToAction";


const API_URL = `${import.meta.env.VITE_API_URL}/properties`;

function PropertyList() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");

  useEffect(() => {
    async function fetchProperties() {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to load properties.");
        }

        const data = await response.json();
        setProperties(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProperties();
  }, []);

  // Filter properties by title, location, and status.
  const filteredProperties = properties.filter((property) => {
    const query = searchTerm.trim().toLowerCase();

    const title = String(property.title ?? "").toLowerCase();
    const location = String(property.location ?? "").toLowerCase();

    const matchesSearch =
      title.includes(query) || location.includes(query);

    const matchesStatus =
      statusFilter === "all" || property.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Sort the filtered properties.
  const sortedProperties = [...filteredProperties].sort((a, b) => {
    switch (sortOrder) {
      case "price-low":
        return Number(a.unit_price) - Number(b.unit_price);

      case "price-high":
        return Number(b.unit_price) - Number(a.unit_price);

      case "value-high":
        return Number(b.property_value) - Number(a.property_value);

      case "available":
        return Number(b.available_units) - Number(a.available_units);

      case "newest":
      default:
        return new Date(b.created_at) - new Date(a.created_at);
    }
  });

  return (
    <main className="page">
      <header className="page-header">
        <nav className="site-nav">
          <Link to="/" className="brand">
            <span className="brand-mark">B</span>
            <span>BrickChain</span>
          </Link>

          <span className="nav-label">
            Real estate marketplace
          </span>
        </nav>

        <Hero />
      </header>
      <PlatformOverview />
      <FeaturedProperties properties={properties} />
      <WhyBrickChain />
      <HowItWorks />
      <CallToAction />


      {loading && <p>Loading properties...</p>}

      {error && (
        <div className="error-panel" role="alert">
          <p>{error}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
        </div>
      )}

      {!loading && !error && properties.length === 0 && (
        <p>No properties found.</p>
      )}

      {!loading && !error && properties.length > 0 && (
        <section className="listings-section">
          <div className="listings-heading">
            <div>
              <p className="eyebrow">THE COLLECTION</p>
              <h2>Explore properties</h2>
            </div>

            <span className="listing-count">
              {sortedProperties.length}{" "}
              {sortedProperties.length === 1
                ? "property"
                : "properties"}
            </span>
          </div>

          <div className="property-filters">
            <input
              type="search"
              className="property-search"
              placeholder="Search properties by name or location..."
              aria-label="Search properties by name or location"
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
            />

            <select
              className="status-filter"
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value)
              }
              aria-label="Filter properties by status"
            >
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>

            <select
              className="sort-filter"
              value={sortOrder}
              onChange={(event) =>
                setSortOrder(event.target.value)
              }
              aria-label="Sort properties"
            >
              <option value="newest">Newest first</option>
              <option value="price-low">Price: Low to high</option>
              <option value="price-high">Price: High to low</option>
              <option value="value-high">Highest property value</option>
              <option value="available">Most available units</option>
            </select>
          </div>

          <div className="property-grid">
            {sortedProperties.map((property) => (
              <Link
                to={`/properties/${property.id}`}
                className="property-card"
                key={property.id}
              >
                {property.image_url ? (
                  <img
                    src={property.image_url}
                    alt={property.title}
                    className="property-image"
                  />
                ) : (
                  <div className="property-image-placeholder">
                    No image available
                  </div>
                )}

                <div className="property-top">
                  <span className="property-label">
                    Real estate
                  </span>

                  <span className={`status ${property.status}`}>
                    {property.status}
                  </span>
                </div>

                <h2>{property.title}</h2>

                <p className="location">
                  {property.location}
                </p>

                <p className="description">
                  {property.description}
                </p>

                <div className="property-value">
                  <span>Property value</span>

                  <strong>
                    {Number(property.property_value).toLocaleString()}
                  </strong>
                </div>

                <div className="property-stats">
                  <div>
                    <span>Total units</span>
                    <strong>
                      {Number(property.total_units).toLocaleString()}
                    </strong>
                  </div>

                  <div>
                    <span>Available units</span>
                    <strong>
                      {Number(property.available_units).toLocaleString()}
                    </strong>
                  </div>

                  <div>
                    <span>Price per unit</span>
                    <strong>
                      {Number(property.unit_price).toLocaleString()}
                    </strong>
                  </div>
                </div>
              </Link>
            ))}

            {sortedProperties.length === 0 && (
              <p className="empty-results">
                No properties match your search.
                Try another name or location.
              </p>
            )}
          </div>
        </section>
      )}
    </main>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<PropertyList />} />
      <Route
        path="/properties/:id"
        element={<PropertyDetails />}
      />
      <Route path="/add-property" element={<AddProperty />} />
    </Routes>
  );
}

export default App;
