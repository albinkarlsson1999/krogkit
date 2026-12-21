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