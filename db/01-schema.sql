CREATE TABLE restaurants (
    id SERIAL PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    layout TEXT NOT NULL DEFAULT 'casual',
    phone TEXT,
    email TEXT,
    street TEXT,
    postal_code TEXT,
    city TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE restaurant_themes (
    restaurant_id INTEGER PRIMARY KEY REFERENCES restaurants(id) ON DELETE CASCADE,
    color_primary TEXT NOT NULL DEFAULT '#b3261e',
    color_background TEXT NOT NULL DEFAULT '#fff8f0',
    color_text TEXT NOT NULL DEFAULT '#1f1f1f'
);

CREATE TABLE restaurant_stories (
    restaurant_id INTEGER PRIMARY KEY REFERENCES restaurants(id) ON DELETE CASCADE,
    story_title TEXT NOT NULL,
    story_text TEXT NOT NULL
);

CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    restaurant_id INTEGER NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE items (
    id SERIAL PRIMARY KEY,
    category_id INTEGER NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    description TEXT,
    sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE prices (
    id SERIAL PRIMARY KEY,
    item_id INTEGER NOT NULL REFERENCES items(id) ON DELETE CASCADE,
    label TEXT,
    amount INTEGER NOT NULL CHECK ( amount >= 0 ),
    sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE ingredients (
    id SERIAL PRIMARY KEY,
    restaurant_id INTEGER NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    UNIQUE (restaurant_id, name)
);

CREATE TABLE item_ingredients (
    item_id INTEGER NOT NULL REFERENCES items(id) ON DELETE CASCADE,
    ingredient_id INTEGER NOT NULL REFERENCES ingredients(id) ON DELETE CASCADE,
    sort_order INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (item_id, ingredient_id)
);

CREATE INDEX idx_categories_restaurant_id ON categories(restaurant_id);
CREATE INDEX idx_items_category_id ON items(category_id);
CREATE INDEX idx_prices_item_id ON prices(item_id);
CREATE INDEX idx_item_ingredients_ingredient_id ON item_ingredients(ingredient_id);