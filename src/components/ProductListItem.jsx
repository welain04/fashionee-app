function ProductListItem({ id, image, name, price, oldPrice, cart, setCart, uniqueElemCart }) {
        const quantity = cart.reduce((total, item) => {
        return item.id === id ? total + 1 : total;
    }, 0);

    const handleAdd = (uniqueElemCart, id) => {
        const existingProduct = uniqueElemCart.findIndex((elem) => (elem.id === id))
        setCart((prev) => [...prev, uniqueElemCart[existingProduct]])
    }

    const handleRemove = (id) => {
        setCart((prev) => {
            const existingProduct = prev.findLastIndex((elem) => (elem.id === id))
            if (existingProduct >= 0) {
                const newArr = prev.filter((elem, index) => index !== existingProduct);
                return newArr ? [...newArr] : []
            }
            else {
                return [...prev];
            }
        })
    }

    const handleRemoveAll = (id) => {
        setCart((prev) => {
            const newArr = prev.filter((elem) => elem.id !== id);
            return newArr ? [...newArr] : []
        })
    }

    return (
        <div className="product">
            <img className="photo" src={image} alt="product photo" />
            <div className="product-info">
                <div className="title">{name}</div>
                <div className="price-wripper">
                    <div className="price-and-quantity">
                        <div className="price">
                            {oldPrice && <div className="old-price">{`$${oldPrice}`}</div>}
                            <div className="current-price">{`$${price}`}</div>
                        </div>
                        <div className="quantity">
                            <button className="count-button" onClick={() => handleRemove(id)}>-</button>
                            <div className="count">{quantity}</div>
                            <button className="count-button" onClick={() => handleAdd(uniqueElemCart, id)}>+</button>
                        </div>
                    </div>
                    <div className="total-price">{`$${(price * quantity).toFixed(2)}`}</div>
                </div>
                <button className="close" onClick={() => handleRemoveAll(id)}>x</button>
            </div>
        </div>
    );
}

export default ProductListItem