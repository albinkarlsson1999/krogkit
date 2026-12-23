export function groupMenu(rows) {
    const categories = [];

    for (const row of rows) {
        let category = categories.find(c => c.id === row.category_id);
        if (!category) {
            category = { id: row.category_id, name: row.category, items: [] };
            categories.push(category);
        }

        let item = category.items.find(i => i.id === row.item_id);
        if (!item) {
            item = {
                id: row.item_id,
                name: row.item,
                ingredients: row.ingredients,
                prices: [],
            };
            category.items.push(item);
        }

        item.prices.push({ id: row.price_id, label: row.label, amount: row.amount });
    }

    return { categories };
}