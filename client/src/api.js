export async function fetchMenu(slug) {
    const res = await fetch(`/api/sites/${slug}/menu`);
    if (!res.ok) {
        throw new Error("Failed to fetch menu");
    }
    return res.json();
}