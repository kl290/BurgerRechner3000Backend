-- Umbennenung der Columns in products (06.05.2026)
ALTER TABLE products RENAME COLUMN product_id TO id;
ALTER TABLE products RENAME COLUMN product_name TO name;
ALTER TABLE products RENAME COLUMN product_details TO ingredients;
ALTER TABLE products RENAME COLUMN product_category TO category;
ALTER TABLE products RENAME COLUMN product_price TO price;


-- Umbennenung der Columns in orders (06.05.2026)
ALTER TABLE orders RENAME COLUMN order_id TO id;
ALTER TABLE orders RENAME COLUMN order_date TO ordered_at;
ALTER TABLE orders RENAME COLUMN total_amount TO total_price;