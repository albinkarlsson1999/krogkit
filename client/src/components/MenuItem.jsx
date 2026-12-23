export default function MenuItem({item}) {
    return (
        <li className="menu-item">
            <div className="menu-item__head">
                <span className="menu-item__name">{item.name}</span>
                <span className="menu-item__prices">
                    {item.prices.map(price => (
                        <span key={price.id}>
                            {price.label && <small>{price.label}</small>}
                            {price.amount} kr
                        </span>
                    ))}
                </span>
            </div>
            {item.ingredients && (<p className="menu-item__ingredients">{item.ingredients}</p>)}
        </li>
    )
}