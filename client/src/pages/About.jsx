import PageHeader from '../components/common/PageHeader.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import { FiMapPin, FiClock, FiPhone } from 'react-icons/fi';
import { BUSINESS, DEMO_NOTES } from '../utils/constants.js';

function About() {
  return (
    <>
      <PageHeader
        title="About Teqwa"
        subtitle="A local cafe in Kemissie, welcoming you every day."
      />

      <section className="section-padding">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80"
                alt="Cafe interior seating area"
                className="img-fluid rounded-3 shadow-sm"
                loading="lazy"
              />
            </div>
            <div className="col-lg-6">
              <SectionTitle
                eyebrow="Our Story"
                title="Rooted in community, served with care"
                align="left"
                subtitle=""
              />
              <p className="text-muted-custom">
                Teqwa is a neighborhood cafe located near Kemissie Secondary School in Kemissie, Ethiopia.
                We aim to provide a comfortable place where customers can enjoy quality drinks, meals, and friendly service.
              </p>
              <p className="placeholder-note">{DEMO_NOTES.about}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card-surface h-100 p-4">
                <h4 className="mb-2">Our Mission</h4>
                <p className="text-muted-custom mb-0">
                  To serve fresh, satisfying food and drinks in a clean, welcoming space for the Kemissie community.
                  <span className="placeholder-note d-block mt-2">(Demo placeholder)</span>
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card-surface h-100 p-4">
                <h4 className="mb-2">Our Vision</h4>
                <p className="text-muted-custom mb-0">
                  To be one of Kemissie’s most trusted and loved cafes for everyday moments and gatherings.
                  <span className="placeholder-note d-block mt-2">(Demo placeholder)</span>
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card-surface h-100 p-4">
                <h4 className="mb-2">Our Values</h4>
                <ul className="text-muted-custom mb-0 ps-3">
                  <li>Quality and freshness</li>
                  <li>Friendly customer service</li>
                  <li>Cleanliness and comfort</li>
                  <li>Community care</li>
                </ul>
                <span className="placeholder-note d-block mt-2">(Demo placeholder)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: '#f3eeea' }}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="card-surface p-4 p-md-5">
                <h3 className="mb-3">Visit Teqwa</h3>
                <div className="d-grid gap-2 text-muted-custom">
                  <p className="mb-0">
                    <FiMapPin className="me-2" style={{ color: 'var(--color-amber)' }} />
                    {BUSINESS.location}
                  </p>
                  <p className="mb-0">
                    <FiClock className="me-2" style={{ color: 'var(--color-amber)' }} />
                    {BUSINESS.hours}{' '}
                    <span className="placeholder-note">({DEMO_NOTES.hours})</span>
                  </p>
                  <p className="mb-0">
                    <FiPhone className="me-2" style={{ color: 'var(--color-amber)' }} />
                    <a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phone}</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
