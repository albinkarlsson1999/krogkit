export function groupMenu(rows) {
    const categories = [];

    for (const row of rows) {
        let category = categories.find(c => c.name === row.category);
        if (!category) {
            category = { name: row.category, items: [] };
            categories.push(category);
        }

        let item = category.items.find(i => i.name === row.item);
        if (!item) {
            item = {
                name: row.item,
                ingredients: row.ingredients,
                prices: []
            };
            category.items.push(item);
        }
        item.prices.push({label: row.label, amount: row.amount});
    }
    return {categories};
}