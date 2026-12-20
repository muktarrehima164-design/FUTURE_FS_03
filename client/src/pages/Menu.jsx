import { useEffect, useMemo, useState } from 'react';
import PageHeader from '../components/common/PageHeader.jsx';
import MenuCard from '../components/menu/MenuCard.jsx';
import StatusAlert from '../components/common/StatusAlert.jsx';
import api from '../services/api.js';
import { DEMO_NOTES } from '../utils/constants.js';

const DEMO_CATEGORIES = ['All', 'Hot Drinks', 'Breakfast', 'Main Dishes', 'Cold Drinks'];

const FALLBACK_ITEMS = [
  { id: 1, category: 'Hot Drinks', name: 'Traditional Macchiato', description: 'Rich Ethiopian-style macchiato (demo).', price: 60, available: true, image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80' },
  { id: 2, category: 'Hot Drinks', name: 'Tea (Shai)', description: 'Hot tea served fresh (demo).', price: 25, available: true, image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=80' },
  { id: 3, category: 'Breakfast', name: 'Special Breakfast Plate', description: 'Eggs, bread, and sides (demo).', price: 180, available: true, image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=900&q=80' },
  { id: 4, category: 'Breakfast', name: 'Firfir', description: 'Traditional breakfast option (demo).', price: 120, available: true, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80' },
  { id: 5, category: 'Main Dishes', name: 'Rice with Chicken', description: 'Flavorful rice dish with chicken (demo).', price: 280, available: true, image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80' },
  { id: 6, category: 'Main Dishes', name: 'Pasta', description: 'Pasta with house sauce (demo).', price: 200, available: false, image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80' },
  { id: 7, category: 'Cold Drinks', name: 'Fresh Mango Juice', description: 'Seasonal fresh juice (demo).', price: 90, available: true, image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=900&q=80' },
  { id: 8, category: 'Cold Drinks', name: 'Bottled Water', description: 'Bottled drinking water (demo).', price: 25, available: true, image: 'https://images.unsplash.com/photo-1564419320461-6870880221ad?auto=format&fit=crop&w=900&q=80' }
];

const fallbackImage = 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80';

function normalizeApiItem(item) {
  return {
    id: item.id,
    category: item.category || 'Uncategorized',
    name: item.name,
    description: item.description || '',
    price: Number(item.price || 0),
    available: Boolean(item.available ?? item.isAvailable),
    image: item.imageUrl || fallbackImage
  };
}

function Menu() {
  const [categories, setCategories] = useState(DEMO_CATEGORIES);
  const [items, setItems] = useState(FALLBACK_ITEMS);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    let mounted = true;

    async function loadMenu() {
      setLoading(true);
      try {
        const [categoryResult, itemResult] = await Promise.all([
          api.getCategories(),
          api.getMenuItems()
        ]);

        if (!mounted) return;

        const apiCategories = (categoryResult.data || []).map((category) => category.name);
        const apiItems = (itemResult.data || []).map(normalizeApiItem);

        if (apiItems.length > 0) {
          setItems(apiItems);
          setCategories(['All', ...apiCategories]);
        }
      } catch (error) {
        if (mounted) {
          setStatus({
            type: 'warning',
            message: `Live menu could not be loaded (${error.message}). Showing demo menu below.`
          });
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadMenu();
    return () => {
      mounted = false;
    };
  }, []);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return items;
    return items.filter((item) => item.category === activeCategory);
  }, [activeCategory, items]);

  return (
    <>
      <PageHeader
        title="Our Menu"
        subtitle="Explore our drinks and meals. Prices shown in ETB."
      />

      <section className="section-padding">
        <div className="container">
          {status.message && (
            <div className="alert alert-warning" role="alert">
              {status.message}
            </div>
          )}

          <p className="text-center placeholder-note mb-4">{DEMO_NOTES.menu}</p>

          <div className="d-flex flex-wrap gap-2 justify-content-center mb-4">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`btn ${activeCategory === category ? 'btn-brand' : 'btn-brand-outline'}`}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border" style={{ color: 'var(--color-amber)' }} role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="text-muted-custom mt-3 mb-0">Loading menu...</p>
            </div>
          ) : (
            <div className="row g-4">
              {filteredItems.map((item) => (
                <div className="col-md-6 col-lg-4" key={item.id}>
                  <MenuCard item={item} />
                </div>
              ))}
            </div>
          )}

          {!loading && filteredItems.length === 0 && (
            <p className="text-center text-muted-custom mt-4">No items found in this category.</p>
          )}
        </div>
      </section>
    </>
  );
}

export default Menu;
