import { Link } from 'react-router-dom';
import { FiPhone, FiMapPin, FiClock, FiMail } from 'react-icons/fi';
import { FaWhatsapp, FaFacebook, FaTelegram } from 'react-icons/fa';
import { BUSINESS, DEMO_NOTES } from '../../utils/constants.js';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-4">
            <h5 className="brand-mark" style={{ color: '#fff' }}>
              {BUSINESS.name}<span>.</span>
            </h5>
            <p className="mb-2">
              A cozy cafe in Kemissie serving fresh drinks and meals in a welcoming atmosphere.
            </p>
            <p className="placeholder-note mb-0" style={{ color: '#d5c8be' }}>
              Demo website content. Menu and hours shown as placeholders until verified.
            </p>
          </div>

          <div className="col-md-2 col-6">
            <h6>Quick Links</h6>
            <ul className="list-unstyled d-grid gap-2 mb-0">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/menu">Menu</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/reservation">Reserve a Table</Link></li>
            </ul>
          </div>

          <div className="col-md-3 col-6">
            <h6>Contact</h6>
            <ul className="list-unstyled d-grid gap-2 mb-0">
              <li>
                <a href={`tel:${BUSINESS.phoneTel}`}>
                  <FiPhone className="me-2" aria-hidden="true" />{BUSINESS.phone}
                </a>
              </li>
              <li>
                <a href={BUSINESS.whatsappUrl} target="_blank" rel="noreferrer">
                  <FaWhatsapp className="me-2" aria-hidden="true" />WhatsApp (demo)
                </a>
              </li>
              <li>
                <span>
                  <FiMapPin className="me-2" aria-hidden="true" />{BUSINESS.location}
                </span>
              </li>
              <li>
                <span>
                  <FiMail className="me-2" aria-hidden="true" />[email placeholder]
                </span>
              </li>
            </ul>
          </div>

          <div className="col-md-3">
            <h6>Opening Hours</h6>
            <p className="mb-2">
              <FiClock className="me-2" aria-hidden="true" />{BUSINESS.hours}
            </p>
            <p className="placeholder-note mb-3" style={{ color: '#d5c8be' }}>
              {DEMO_NOTES.hours}
            </p>
            <div className="d-flex gap-3 fs-5">
              <a href={BUSINESS.socials.facebook} aria-label="Facebook (placeholder)" title="Facebook (placeholder)"><FaFacebook /></a>
              <a href={BUSINESS.socials.telegram} aria-label="Telegram (placeholder)" title="Telegram (placeholder)"><FaTelegram /></a>
              <a href={BUSINESS.whatsappUrl} target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
            </div>
          </div>
        </div>

        <div className="footer-bottom d-flex flex-column flex-md-row justify-content-between gap-2">
          <span>&copy; {year} {BUSINESS.name}. All rights reserved.</span>
          <span>Demo website for business presentation.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
