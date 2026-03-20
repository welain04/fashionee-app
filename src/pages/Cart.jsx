import ProductListCart from '../components/ProductListCart'
import Order from '../components/Order'
import PromoCodeWrapper from '../components/PromoCodeWrapper'

function Cart({ cart, setCart }) {
    const uniqueElemCartSetString = new Set(cart.map(e => JSON.stringify(e)));
    const uniqueElemCart = Array.from(uniqueElemCartSetString).map(e => JSON.parse(e));

    return (
        <div className="container">
            <div className="cart">
                <div className="order-wrapper">
                    <ProductListCart cart={cart} setCart={setCart} uniqueElemCart={uniqueElemCart} />
                    <Order uniqueElemCart={uniqueElemCart} cart={cart} />
                </div>
                <PromoCodeWrapper />
            </div>
        </div>
    )
}

export default Cart