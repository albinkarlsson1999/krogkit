INSERT INTO restaurants (slug, name, phone, email, street, postal_code, city) VALUES (
    'pizzeria', 'Pizzeria Example', '036-000 00 00', 'hej@pizzeriaexample.se', 'Exempelgatan 1', '55522', 'Jönköping'
);

INSERT INTO restaurant_themes (restaurant_id) VALUES (
    (SELECT id FROM restaurants WHERE slug = 'pizzeria')
);

INSERT INTO restaurant_stories (restaurant_id, story_title, story_text) VALUES (
    (SELECT id FROM restaurants WHERE slug = 'pizzeria'),'Example pizza story', 'Lorem ipsum'
);