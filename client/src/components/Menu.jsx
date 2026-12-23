import MenuItem from "./MenuItem.jsx";

export default function Menu({ menu }) {
    return (
        <section className="menu">
            {menu.categories.map(category => (
                <div key={category.id} className="menu__category">
                    <h2>{category.name}</h2>
                    <ul>
                        {category.items.map(item => (
                            <MenuItem key={item.id} item={item} />
                        ))}
                    </ul>
                </div>
            ))}
        </section>
    );
}