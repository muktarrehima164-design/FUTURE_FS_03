import PageHeader from '../components/common/PageHeader.jsx';
import ReservationForm from '../components/reservation/ReservationForm.jsx';
import { FiPhone, FiMapPin, FiClock } from 'react-icons/fi';
import { BUSINESS, DEMO_NOTES } from '../utils/constants.js';

function Reservation() {
  return (
    <>
      <PageHeader
        title="Reserve a Table"
        subtitle="Request a table at Teqwa. We’ll confirm by phone (demo flow)."
      />

      <section className="section-padding">
        <div className="container">
          <div className="row g-4 justify-content-center">
            <div className="col-lg-8">
              <ReservationForm />
            </div>

            <div className="col-lg-4">
              <div className="card-surface p-4 h-100">
                <h5 className="mb-3">Before you visit</h5>
                <p className="text-muted-custom mb-2">
                  <FiMapPin className="me-2" style={{ color: 'var(--color-amber)' }} />
                  <strong>Location:</strong> {BUSINESS.location}
                </p>
                <p className="text-muted-custom mb-2">
                  <FiPhone className="me-2" style={{ color: 'var(--color-amber)' }} />
                  <strong>Phone:</strong> <a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phone}</a>
                </p>
                <p className="text-muted-custom mb-3">
                  <FiClock className="me-2" style={{ color: 'var(--color-amber)' }} />
                  <strong>Hours:</strong> {BUSINESS.hours}{' '}
                  <span className="placeholder-note">({DEMO_NOTES.hours})</span>
                </p>
                <p className="text-muted-custom mb-0">For urgent reservations, calling is fastest.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Reservation;
