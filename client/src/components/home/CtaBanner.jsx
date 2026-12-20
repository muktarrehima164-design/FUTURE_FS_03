import { Link } from 'react-router-dom';
import { FiPhone } from 'react-icons/fi';
import { BUSINESS } from '../../utils/constants.js';

function CtaBanner() {
  return (
    <section className="py-5" style={{ backgroundColor: 'var(--color-espresso)', color: '#fff' }}>
      <div className="container">
        <div className="row align-items-center g-3">
          <div className="col-lg-8">
            <h2 className="mb-2" style={{ color: '#fff' }}>Ready to visit Teqwa?</h2>
            <p className="mb-0" style={{ color: '#e8ddd5' }}>
              Call us, message on WhatsApp, or reserve a table online.
            </p>
          </div>
          <div className="col-lg-4 d-flex flex-wrap gap-2 justify-content-lg-end">
            <a href={`tel:${BUSINESS.phoneTel}`} className="btn btn-brand">
              <FiPhone className="me-1" /> Call Now
            </a>
            <Link to="/reservation" className="btn btn-outline-light">Reserve a Table</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CtaBanner;
