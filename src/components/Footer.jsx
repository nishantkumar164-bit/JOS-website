
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight
} from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-main">

          <div className="footer-brand">
            <img src="/logo.png" alt="Journals and Online Services" />
            <p>
              Connecting global scholarship with academic
              institutions through trusted publishing,
              journal supply and digital knowledge solutions.
            </p>
          </div>

          <div className="footer-column">
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/services">Our Services</Link>
            <Link to="/contact">Contact Us</Link>
          </div>

          <div className="footer-column">
            <h4>Our Services</h4>
            <span>Institutional Journal Supply</span>
            <span>E-Book Publishing</span>
            <span>Printed Book Distribution</span>
            <span>Digital Book Distribution</span>
          </div>

          <div className="footer-column footer-contact">
            <h4>Get in Touch</h4>
            <p><Mail size={16} /> Journalsandos@gmail.com</p>
            <p><Phone size={16} /> +91 9999 808 313</p>
            <p><MapPin size={16} /> India</p>
            <Link to="/contact" className="footer-link">
              Send an enquiry <ArrowUpRight size={15} />
            </Link>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Journals and Online Services.
            All Rights Reserved.
          </p>

          <div className="footer-legal-links">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <span>|</span>
            <Link to="/terms-and-conditions">Terms & Conditions</Link>
          </div>

          <p>Empowering Knowledge. Enabling Research.</p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
