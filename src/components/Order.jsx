import { useState, useEffect } from 'react'

import ButtonWrapper from '../components/ButtonWrapper'
import OrderPriceWripper from '../components/OrderPriceWripper'

function Order({ cart, uniqueElemCart }) {
    const [orderPrice, setOrderPrice] = useState(0)

    const [clientOrderData, setClientOrderData] = useState( // условно, тестовая версия
        { orderId: 1, orderPrice: orderPrice, discount: 0, delivery: true, deliveryData: null, deliveryPrice: 16 }
    );

    useEffect(() => {
        let newOrderPrice = 0
        uniqueElemCart.map((product) => { // количество экземпляров в cart
            const arrSameProducts = cart.filter((elem) => elem.id === product.id);
            const cost = Math.round(arrSameProducts.length * product.price * 100) / 100;
            newOrderPrice += cost
            return
        })
        setClientOrderData(
        { orderId: 1, orderPrice: newOrderPrice.toFixed(2), discount: 0.2, delivery: true, deliveryData: "Aug 02 at 16:00", deliveryPrice: 16 }
    );
        return setOrderPrice(newOrderPrice)
    }, [cart]);

    return (
        <div className="order">
            <div className="title">Your Order</div>
            <OrderPriceWripper key={clientOrderData.orderId} clientOrderData={clientOrderData} />
            <ButtonWrapper />
        </div>
    );
}

export default Order