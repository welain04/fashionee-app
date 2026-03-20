function ProductButtonForBuy({ product, cart, setCart }) { //  по клику меняется кол-во товара
    const quantity = cart.reduce((total, item) => {
        return item.id === product.id ? total + 1 : total;
    }, 0);

    const handleAdd = (product) => {
        setCart((prev) => [...prev, product])
    }

    const handleRemove = (productId) => {
        setCart((prev) => {
            const existingProduct = prev.findLastIndex((elem) => (elem.id === productId))
            if (existingProduct >= 0) {
                const newArr = prev.filter((item, index) => index !== existingProduct);
                return [...newArr]
            }
            else {
                return [...prev];
            }
        })
    }

    if (quantity === 0) {
        return (
            <div className="button-wrapper">
                <button className="button button-buy" onClick={() => {
                    handleAdd(product)
                }}>Buy</button>
                <div className="vertical-line"></div>
            </div>
        )
    } else {
        return (
            <div className="button-wrapper-quantity">
                <button className="button-minus" onClick={() => { handleRemove(product.id) }} >-</button>
                <div className="quantity">{quantity}</div>
                <button className="button-plus" onClick={() => { handleAdd(product) }} >+</button>
            </div>
        )
    }

}

export default ProductButtonForBuy