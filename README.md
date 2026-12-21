# Krogkit

A website template for small restaurants. One codebase, one database, and a layout for each kind of place.

> **Status:** early development. See the [roadmap](#roadmap) for what works today.

## Why

I used to work as a chef. Many small restaurants have a blurry photo of their menu instead of a website, and enquiries end up in an inbox nobody has time to check during service.

Krogkit aims to fix both: a menu that is easy to read on a phone, and a contact form that reaches the staff as a text message.

## How it works

```
React (Vite)  →  /api  →  Express  →  PostgreSQL
```

The project separates three things:

| | Where | Decides |
|---|---|---|
| Content | PostgreSQL | Name, menu, opening hours, colours |
| Parts | `client/src/components/` | What can be shown |
| Look | `client/src/layouts/` | Order, spacing and feel |

A pizzeria and a fine-dining restaurant share the same components but use different layouts. Two pizzerias share a layout but have their own colours, fonts and pictures.

A new restaurant should only need new rows in the database, with no code changes.

```
krogkit/
├── client/                 React app
│   └── src/
│       ├── App.jsx         picks the layout
│       ├── components/     Menu, MenuItem, OpeningHours, Story, Location
│       └── layouts/
│           └── casual/     layout for pizzerias and similar places
├── server/                 Express API
│   ├── index.js
│   ├── db.js               database connection
│   └── routes/
├── db/
│   ├── schema.sql          tables
│   └── seed.sql            demo data
├── docker-compose.yml      PostgreSQL for development
└── .env                    secrets, never committed
```

### Data model

```
restaurants
  └── categories
        └── items
              └── prices
```

- **Prices are their own table**, so a dish can have one size or many.
- **Prices are stored as integers**, never as floating point numbers.
- **Every list has a `sort_order`**, because a database has no order of its own.

## Getting started

Requires Node.js and Docker.

```bash
cp .env.example .env        # set your own database password
docker compose up -d        # start PostgreSQL
```

More steps will be added as the server and client are built.

## Roadmap

- [ ] PostgreSQL running in Docker
- [ ] Schema for restaurants, categories, items and prices
- [ ] Demo data for a fictional pizzeria
- [ ] API endpoint: `GET /api/sites/:slug/menu`
- [ ] Menu rendered in React
- [ ] Casual layout: opening hours, call button, menu, location
- [ ] Opening hours, theme colours and story in the database
- [ ] Elegant layout for fine dining
- [ ] Activity layout with packages and group form
- [ ] Group enquiries forwarded by SMS
- [ ] Admin page where restaurants can edit their own menu

## Design decisions

- **Content lives in the database.** Anything that differs between two restaurants is data, never code.
- **One layout per kind of place, not per customer.** Keeps the number of layouts small.
- **Lists as tables.** Prices and opening hours have their own tables, so the components need no special cases.
- **Features are switched on per restaurant.** No `if (site === "pizzeria")` in the code.
- **Colours are named by role.** `primary`, not `red`, so a new theme only changes values.
- **The recipient's phone number stays on the server.** The browser only sends which site the form belongs to, so the form can't be used to text arbitrary numbers.

## Tech

React, Vite, Node.js, Express, PostgreSQL and Docker. An SMS API is planned for enquiries.

## Author

Albin Karlsson, [albinkarlsson.dev](https://albinkarlsson.dev)

Source available for viewing. All rights reserved

The demo restaurants are fictional.
