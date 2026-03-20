import ProductCard from './ProductCard'

function Products({ favorites, setFavorites, cart, setCart, products }) {
    return (
        <div className="products">
            {products.map((product) => (
                <ProductCard key={product.id} product={product}
                    favorites={favorites} setFavorites={setFavorites}
                    cart={cart} setCart={setCart} />
            ))}
        </div>
    );
}

export default Products


