import { pool } from "../db.js";

export async function getMenuRows(slug) {
    const result = await pool.query(
        `
    SELECT c.name AS category,
           i.name AS item,
           i.id AS id,
           p.label,
           p.amount,
           (SELECT string_agg(ing.name, ', ' ORDER BY ii.sort_order)
              FROM item_ingredients ii
              JOIN ingredients ing ON ing.id = ii.ingredient_id
             WHERE ii.item_id = i.id) AS ingredients
    FROM restaurants r
             JOIN categories c ON c.restaurant_id = r.id
             JOIN items i ON c.id = i.category_id
             JOIN prices p ON p.item_id = i.id
    WHERE r.slug = $1
    ORDER BY c.sort_order, i.sort_order, p.sort_order
    `,
        [slug]
    );

    return result.rows;
}