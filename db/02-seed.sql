-- Restaurant
INSERT INTO restaurants (slug, name, phone, email, street, postal_code, city)
VALUES ('pizzeria', 'Pizzeria Example', '036-000 00 00', 'hej@pizzeriaexample.se', 'Exempelgatan 1', '55522',
        'Jönköping');

-- Theme
INSERT INTO restaurant_themes (restaurant_id)
VALUES ((SELECT id FROM restaurants WHERE slug = 'pizzeria'));

-- Story
INSERT INTO restaurant_stories (restaurant_id, story_title, story_text)
VALUES ((SELECT id FROM restaurants WHERE slug = 'pizzeria'), 'Example pizza story', 'Lorem ipsum');

-- Categories
INSERT INTO categories (restaurant_id, name, sort_order)
SELECT r.id, v.name, v.sort_order
FROM restaurants r,
     (VALUES ('Pizzas', 1),
             ('Drinks', 2)) AS v(name, sort_order)
WHERE r.slug = 'pizzeria';

-- Items
INSERT INTO items (category_id, name, sort_order)
SELECT c.id, v.name, v.sort_order
FROM restaurants r
         JOIN categories c ON c.restaurant_id = r.id
         JOIN (VALUES ('Pizzas', 'Margherita', 1),
                      ('Pizzas', 'Vesuvio', 2),
                      ('Pizzas', 'Capricciosa', 3),
                      ('Drinks', 'Soda', 1)) AS v(category, name, sort_order) ON c.name = v.category
WHERE r.slug = 'pizzeria';

-- Prices
INSERT INTO prices (item_id, label, amount, sort_order)
SELECT i.id, v.label, v.amount, v.sort_order
FROM restaurants r
         JOIN categories c ON c.restaurant_id = r.id
         JOIN items i ON i.category_id = c.id
         JOIN (VALUES ('Margherita', 'Regular', 105, 1),
                      ('Margherita', 'Family', 260, 2),
                      ('Vesuvio', 'Regular', 110, 1),
                      ('Vesuvio', 'Family', 270, 2),
                      ('Capricciosa', 'Regular', 120, 1),
                      ('Capricciosa', 'Family', 280, 2),
                      ('Soda', NULL, 25, 1)) AS v(item, label, amount, sort_order) ON i.name = v.item
WHERE r.slug = 'pizzeria';

-- Ingredients
INSERT INTO ingredients (restaurant_id, name)
SELECT r.id, v.name
FROM restaurants r,
     (VALUES ('Tomato sauce'),
             ('Cheese'),
             ('Ham'),
             ('Mushrooms')) AS v(name)
WHERE r.slug = 'pizzeria';

-- Ingredients per item
INSERT INTO item_ingredients (item_id, ingredient_id, sort_order)
SELECT i.id, ing.id, v.sort_order
FROM restaurants r
         JOIN categories c ON c.restaurant_id = r.id
         JOIN items i ON i.category_id = c.id
         JOIN ingredients ing ON ing.restaurant_id = r.id
         JOIN (VALUES ('Margherita', 'Tomato sauce', 1),
                      ('Margherita', 'Cheese', 2),
                      ('Vesuvio', 'Tomato sauce', 1),
                      ('Vesuvio', 'Cheese', 2),
                      ('Vesuvio', 'Ham', 3),
                      ('Capricciosa', 'Tomato sauce', 1),
                      ('Capricciosa', 'Cheese', 2),
                      ('Capricciosa', 'Ham', 3),
                      ('Capricciosa', 'Mushrooms', 4)) AS v(item, ingredient, sort_order)
              ON i.name = v.item AND ing.name = v.ingredient
WHERE r.slug = 'pizzeria';