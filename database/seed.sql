-- Demo seed data for public website content.
-- These are clearly demo menu items/prices, not verified Teqwa menu items.

INSERT INTO categories (name, description) VALUES
  ('Hot Drinks', 'Coffee, tea, and warm beverages'),
  ('Breakfast', 'Morning meals and light plates'),
  ('Main Dishes', 'Lunch and dinner meals'),
  ('Cold Drinks', 'Juices and refreshing drinks')
ON CONFLICT (name) DO NOTHING;

INSERT INTO menu_items (category_id, name, description, price, image_url, is_available)
SELECT c.id, x.name, x.description, x.price, x.image_url, x.is_available
FROM categories c
JOIN (
  VALUES
    ('Hot Drinks', 'Traditional Macchiato', 'Rich Ethiopian-style macchiato (demo).', 60.00::numeric, 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80', TRUE),
    ('Hot Drinks', 'Tea (Shai)', 'Hot tea served fresh (demo).', 25.00::numeric, 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=80', TRUE),
    ('Breakfast', 'Special Breakfast Plate', 'Eggs, bread, and sides (demo).', 180.00::numeric, 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=900&q=80', TRUE),
    ('Breakfast', 'Firfir', 'Traditional breakfast option (demo).', 120.00::numeric, 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80', TRUE),
    ('Main Dishes', 'Rice with Chicken', 'Flavorful rice dish with chicken (demo).', 280.00::numeric, 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80', TRUE),
    ('Main Dishes', 'Pasta', 'Pasta with house sauce (demo).', 200.00::numeric, 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80', FALSE),
    ('Cold Drinks', 'Fresh Mango Juice', 'Seasonal fresh juice (demo).', 90.00::numeric, 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=900&q=80', TRUE),
    ('Cold Drinks', 'Bottled Water', 'Bottled drinking water (demo).', 25.00::numeric, 'https://images.unsplash.com/photo-1564419320461-6870880221ad?auto=format&fit=crop&w=900&q=80', TRUE)
) AS x(category_name, name, description, price, image_url, is_available)
  ON x.category_name = c.name
ON CONFLICT DO NOTHING;
