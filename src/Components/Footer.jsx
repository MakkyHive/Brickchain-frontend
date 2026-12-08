
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link to="/" className="brand">
            <span className="brand-mark">B</span>
            <span>BrickChain</span>
          </Link>

          <p>
            Discover property opportunities and explore
            real estate with greater clarity.
          </p>
        </div>

        <div className="footer-links">
          <div className="footer-column">
            <h3>Explore</h3>
            <Link to="/">Home</Link>
            <Link to="/#properties">Properties</Link>
            <Link to="/add-property">List a property</Link>
          </div>

          <div className="footer-column">
            <h3>Platform</h3>
            <a href="/#how-it-works">How it works</a>
            <a href="/#why-brickchain">Why BrickChain</a>
          </div>

          <div className="footer-column">
            <h3>Connect</h3>
            <a href="https://github.com/MakkyHive" target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} BrickChain. All rights reserved.</p>
        <span>Built for better property discovery.</span>
      </div>
    </footer>
  );
}

export default Footer;
