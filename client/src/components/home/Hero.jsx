import { Link } from 'react-router-dom';
import { FiArrowRight, FiMapPin, FiClock } from 'react-icons/fi';
import { BUSINESS, DEMO_NOTES } from '../../utils/constants.js';

function Hero() {
  return (
    <section
      className="position-relative text-white hero-section"
      style={{
        backgroundImage:
          'linear-gradient(rgba(44,30,22,0.62), rgba(44,30,22,0.62)), url(https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        padding: '7rem 0'
      }}
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-7">
            <p className="text-uppercase fw-semibold mb-2" style={{ letterSpacing: '1px', color: '#f2d7c3' }}>
              Kemissie, Ethiopia
            </p>
            <h1 className="display-4 fw-bold mb-3" style={{ color: '#fff', fontFamily: 'var(--font-heading)' }}>
              Welcome to {BUSINESS.name}
            </h1>
            <p className="lead mb-4" style={{ color: '#f3e9e2', maxWidth: '620px' }}>
              Fresh drinks, tasty meals, and a cozy place to gather — conveniently located near Kemissie Secondary School.
            </p>
            <div className="d-flex flex-wrap gap-3">
              <Link to="/menu" className="btn btn-brand">
                View Menu <FiArrowRight className="ms-1" aria-hidden="true" />
              </Link>
              <Link to="/reservation" className="btn btn-outline-light">
                Reserve a Table
              </Link>
            </div>
            <div className="d-flex flex-wrap gap-4 mt-4 small" style={{ color: '#f3e9e2' }}>
              <span><FiMapPin className="me-1" /> {BUSINESS.locationShort}</span>
              <span><FiClock className="me-1" /> {BUSINESS.hours} <span className="placeholder-note">({DEMO_NOTES.hours})</span></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
