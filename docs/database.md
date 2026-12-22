# Database

```mermaid
erDiagram
    restaurants ||--o| restaurant_themes : has
    restaurants ||--o| restaurant_stories : has
    restaurants ||--o{ categories : has
    restaurants ||--o{ ingredients : has
    categories ||--o{ items : contains
    items ||--o{ prices : has
    items ||--o{ item_ingredients : uses
    ingredients ||--o{ item_ingredients : "used in"

    restaurants {
        int id PK
        text slug UK
        text name
        text layout
        text phone
        text email
        text street
        text postal_code
        text city
        timestamptz created_at
    }
    restaurant_themes {
        int restaurant_id PK, FK
        text color_primary
        text color_background
        text color_text
    }
    restaurant_stories {
        int restaurant_id PK, FK
        text story_title
        text story_text
    }
    categories {
        int id PK
        int restaurant_id FK
        text name
        int sort_order
    }
    items {
        int id PK
        int category_id FK
        text name
        text description
        int sort_order
    }
    prices {
        int id PK
        int item_id FK
        text label
        int amount
        int sort_order
    }
    ingredients {
        int id PK
        int restaurant_id FK
        text name
    }
    item_ingredients {
        int item_id PK, FK
        int ingredient_id PK, FK
        int sort_order
    }
```

## Relations

- `||--o|` one to zero or one
- `||--o{` one to many
- `item_ingredients` links items and ingredients (many to many)