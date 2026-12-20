import { Link } from 'react-router-dom';
import SectionTitle from '../common/SectionTitle.jsx';
import { DEMO_NOTES } from '../../utils/constants.js';

function IntroSection() {
  return (
    <section className="section-padding">
      <div className="container">
        <div className="row align-items-center g-4">
          <div className="col-lg-6">
            <img
              src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=80"
              alt="Coffee and cafe table setting"
              className="img-fluid rounded-3 shadow-sm"
              loading="lazy"
            />
          </div>
          <div className="col-lg-6">
            <SectionTitle
              eyebrow="About Teqwa"
              title="A friendly cafe for every day"
              align="left"
              subtitle=""
            />
            <p className="text-muted-custom">
              Teqwa is a local cafe in Kemissie where guests can enjoy fresh beverages and meals in a comfortable setting.
              Whether you’re stopping by for coffee, breakfast, or a meal with friends, we’re here to serve you.
            </p>
            <p className="placeholder-note">{DEMO_NOTES.about}</p>
            <Link to="/about" className="btn btn-brand-outline mt-2">Learn More</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default IntroSection;
