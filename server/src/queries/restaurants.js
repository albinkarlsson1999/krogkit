import { pool } from "../db.js";

export async function getRestaurant(slug) {
    const result = await pool.query(
        `
            SELECT id, slug, name, layout, phone, email, street, postal_code, city
            FROM restaurants
            WHERE slug = $1
        `,
        [slug]
    );

    return result.rows[0] ?? null;
}