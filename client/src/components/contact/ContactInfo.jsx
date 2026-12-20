import { FiPhone, FiMapPin, FiClock, FiNavigation } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { BUSINESS, DEMO_NOTES } from '../../utils/constants.js';

function ContactInfo() {
  return (
    <div className="card-surface p-4">
      <h5 className="mb-3">Contact Details</h5>
      <div className="d-grid gap-3 text-muted-custom">
        <div>
          <FiPhone className="me-2" style={{ color: 'var(--color-amber)' }} />
          <a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phone}</a>
        </div>
        <div>
          <FaWhatsapp className="me-2" style={{ color: 'var(--color-amber)' }} />
          <a href={BUSINESS.whatsappUrl} target="_blank" rel="noreferrer">
            WhatsApp: {BUSINESS.phone}
          </a>
          <span className="placeholder-note d-block ms-4">Demo: confirm WhatsApp number with owner.</span>
        </div>
        <div>
          <FiMapPin className="me-2" style={{ color: 'var(--color-amber)' }} />
          {BUSINESS.location}
        </div>
        <div>
          <FiClock className="me-2" style={{ color: 'var(--color-amber)' }} />
          {BUSINESS.hours} <span className="placeholder-note">({DEMO_NOTES.hours})</span>
        </div>
      </div>

      <a
        className="btn btn-brand-outline btn-sm mt-4 w-100"
        href={BUSINESS.mapLinkUrl}
        target="_blank"
        rel="noreferrer"
      >
        <FiNavigation className="me-2" aria-hidden="true" />
        Get Directions
      </a>
    </div>
  );
}

export default ContactInfo;
