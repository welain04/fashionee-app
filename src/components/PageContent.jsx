import Showcase from '../pages/Showcase'
import Cart from '../pages/Cart'

function PageContent({ page, cart, setCart, favorites, setFavorites, products }) {
    if (page === 'cart') {
        return <Cart cart={cart} setCart={setCart} />
    } else if (page === 'showcase') {
        return <Showcase favorites={favorites} setFavorites={setFavorites} cart={cart} setCart={setCart} products={products} />
    }
    return null;
}

export default PageContent

