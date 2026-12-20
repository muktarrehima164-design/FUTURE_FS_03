-- Use only when you want to clear demo data during development.
-- Keep admins if you want to preserve login accounts.

TRUNCATE TABLE menu_items, categories, inquiries, reservations RESTART IDENTITY CASCADE;
