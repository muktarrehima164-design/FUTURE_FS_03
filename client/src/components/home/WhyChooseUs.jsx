import { FaMugHot, FaUtensils, FaHeart, FaHandshake } from 'react-icons/fa';
import SectionTitle from '../common/SectionTitle.jsx';

const whyPoints = [
  { icon: <FaMugHot />, title: 'Freshly Prepared', text: 'Quality drinks and meals made with care.' },
  { icon: <FaHeart />, title: 'Cozy Atmosphere', text: 'A welcoming place to relax and meet.' },
  { icon: <FaHandshake />, title: 'Friendly Service', text: 'Warm service that makes you feel at home.' },
  { icon: <FaUtensils />, title: 'Great Variety', text: 'A menu with options for every taste (demo).' }
];

function WhyChooseUs() {
  return (
    <section className="section-padding" style={{ backgroundColor: '#f3eeea' }}>
      <div className="container">
        <SectionTitle
          eyebrow="Why Choose Teqwa"
          title="Made for your everyday moments"
        />

        <div className="row g-4">
          {whyPoints.map((point) => (
            <div className="col-md-6 col-lg-3" key={point.title}>
              <div className="card-surface h-100 p-4 text-center">
                <div className="fs-2 mb-3" style={{ color: 'var(--color-amber)' }}>{point.icon}</div>
                <h5>{point.title}</h5>
                <p className="text-muted-custom mb-0">{point.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
