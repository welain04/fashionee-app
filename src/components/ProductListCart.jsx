import ProductListItem from '../components/ProductListItem'

function ProductListCart({ cart, setCart, uniqueElemCart }) {
    return (
        <div className="product-list">
            {uniqueElemCart.map((product) => (
                <ProductListItem key={product.id} image={product.image} id={product.id} name={product.name}
                    price={product.price} oldPrice={product.oldPrice} cart={cart} setCart={setCart} uniqueElemCart={uniqueElemCart} />
            ))}
        </div>
    );
}

export default ProductListCart