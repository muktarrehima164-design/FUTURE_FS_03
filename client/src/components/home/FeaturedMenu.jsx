import { Link } from 'react-router-dom';
import SectionTitle from '../common/SectionTitle.jsx';
import MenuCard from '../menu/MenuCard.jsx';
import { DEMO_NOTES } from '../../utils/constants.js';

const featuredItems = [
  {
    id: 1,
    name: 'Traditional Macchiato',
    description: 'Rich Ethiopian-style macchiato, freshly prepared.',
    price: 60,
    category: 'Hot Drinks',
    available: true,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 3,
    name: 'Special Breakfast Plate',
    description: 'A satisfying breakfast to start your day.',
    price: 180,
    category: 'Breakfast',
    available: true,
    image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 7,
    name: 'Fresh Juice',
    description: 'Refreshing seasonal fruit juice.',
    price: 90,
    category: 'Cold Drinks',
    available: true,
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=900&q=80'
  }
];

function FeaturedMenu() {
  return (
    <section className="section-padding pt-0">
      <div className="container">
        <SectionTitle
          eyebrow="Our Menu"
          title="Popular picks"
          subtitle={
            <>
              A small preview of what Teqwa offers.{' '}
              <span className="badge-demo ms-1">{DEMO_NOTES.menu}</span>
            </>
          }
        />

        <div className="row g-4">
          {featuredItems.map((item) => (
            <div className="col-md-6 col-lg-4" key={item.id}>
              <MenuCard item={item} />
            </div>
          ))}
        </div>

        <div className="text-center mt-4">
          <Link to="/menu" className="btn btn-brand">See Full Menu</Link>
        </div>
      </div>
    </section>
  );
}

export default FeaturedMenu;
