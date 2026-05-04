
CREATE TABLE products

(
    product_id       CHAR(3)      NOT NULL PRIMARY KEY,
    product_name     CHAR(25)    NOT NULL,
    product_details  CHAR(110),    
    product_kategory CHAR(15)     NOT NULL,
    product_price    NUMERIC(4,2) NOT NULL

); 

INSERT INTO products VALUES ('1', 'Hamburger', '1x Fleisch, 1x Salat, 1x Tomate, 1x Brötchen, 2x Käse', 'burger', 8.00);
INSERT INTO products VALUES ('2', 'Baconburger', '2x Fleisch, 1x Salat, 1x Brötchen, 1x Schinken, 1x Käse', 'burger', 11.00);
INSERT INTO products VALUES ('4', 'Veggieburger', '1x Soja-Patty, 2x Salat, 2x Tomate, 1x glutenfreies Brötchen','burger', 8.00);
INSERT INTO products VALUES ('4', 'Pommes', '','beilagen', 3.00);
INSERT INTO products VALUES ('5', 'Chicken Wings', '','beilagen', 5.00);
INSERT INTO products VALUES ('6', 'Curly Fries', '','beilagen', 3.00);
INSERT INTO products VALUES ('7', 'Cola', '','getränke', 3.00);
INSERT INTO products VALUES ('8', 'Fanta', '','getränke', 4.00);
INSERT INTO products VALUES ('9', 'Sprite', '','getränke', 4.00);
INSERT INTO products VALUES ('10', 'Wasser', '','getränke', 1.50);



