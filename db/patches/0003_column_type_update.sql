-- Änderung es Datentyps in der Tabelle orders Spalte total_price
ALTER TABLE orders
ALTER COLUMN total_price TYPE numeric(6,2);


-- Änderung des Datentyps in der Tabelle order_items Spalte price_at_order_time
ALTER TABLE order_items
ALTER COLUMN price_at_order_time TYPE numeric(6,2);