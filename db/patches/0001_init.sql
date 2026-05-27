-- Tabelle products (04.05.2026)
CREATE TABLE products (
    product_id VARCHAR(255) NOT NULL,
    product_name VARCHAR(255) NOT NULL,
    product_details VARCHAR(255),
    product_category VARCHAR(255) NOT NULL,
    product_price NUMERIC(4,2) NOT NULL,
    CONSTRAINT products_pkey PRIMARY KEY (product_id)
);


-- Tabelle orders (04.05.2026)
CREATE TABLE orders (
    order_id VARCHAR(255) NOT NULL PRIMARY KEY,
    order_date TIMESTAMP,
    total_amount INTEGER,
    status TEXT,
    CONSTRAINT orders_pkey PRIMARY KEY (order_id)
);


-- Tabelle order_items (05.05.2026)
CREATE TABLE order_items (
    id SERIAL NOT NULL PRIMARY KEY,
    order_id VARCHAR(255) NOT NULL REFERENCES orders(order_id) ON DELETE CASCADE,
    product_id VARCHAR(255) NOT NULL REFERENCES products(product_id),
    quantity INT NOT NULL,
    price_at_order_time NUMERIC NOT NULL
);


