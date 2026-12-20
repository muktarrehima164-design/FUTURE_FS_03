import SectionTitle from '../common/SectionTitle.jsx';
import { DEMO_NOTES } from '../../utils/constants.js';

const testimonials = [
  { quote: 'A nice place to relax with great coffee. Friendly staff!', name: 'Sample Customer A' },
  { quote: 'Good location near the school and the service is welcoming.', name: 'Sample Customer B' },
  { quote: 'Tasty food and a comfortable atmosphere. I will visit again.', name: 'Sample Customer C' }
];

function Testimonials() {
  return (
    <section className="section-padding">
      <div className="container">
        <SectionTitle
          eyebrow="Testimonials"
          title="What customers say"
          subtitle={
            <>
              <span className="badge-demo">{DEMO_NOTES.testimonials}</span>
            </>
          }
        />

        <div className="row g-4">
          {testimonials.map((testimonial) => (
            <div className="col-md-4" key={testimonial.name}>
              <div className="card-surface h-100 p-4">
                <p className="mb-3" style={{ color: '#444' }}>&ldquo;{testimonial.quote}&rdquo;</p>
                <p className="mb-0 fw-semibold" style={{ color: 'var(--color-espresso)' }}>
                  {testimonial.name}
                </p>
                <p className="placeholder-note mb-0">Demo only</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
