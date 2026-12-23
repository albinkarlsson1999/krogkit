import { pool } from "../db.js";

export async function getRestaurantColors(slug) {
    const result = await pool.query(
        `
    SELECT t.color_primary,
           t.color_background,
           t.color_text
    FROM restaurants r
             JOIN restaurant_themes t ON t.restaurant_id = r.id
    WHERE r.slug = $1
    `,
        [slug]
    );

    return result.rows[0] ?? null;
}