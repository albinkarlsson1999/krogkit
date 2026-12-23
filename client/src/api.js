export async function fetchMenu(slug) {
    const res = await fetch(`/api/sites/${slug}/menu`);
    if (!res.ok) {
        throw new Error("Failed to fetch menu");
    }
    return res.json();
}

export async function fetchColors(slug) {
    const res = await fetch(`/api/sites/${slug}/colors`);
    if (!res.ok) {
        throw new Error("Failed to fetch colors");
    }
    return res.json();
}

export async function fetchInformation(slug) {
    const res = await fetch(`/api/sites/${slug}/info`);
    if (!res.ok) {
        throw new Error("Failed to fetch info");
    }
    return res.json();
}