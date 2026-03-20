import RenderDelivery from '../components/RenderDelivery'

function OrderPriceWripper({ clientOrderData }) {
    return (
        <div className="order-price-wripper">
            <div className="price-row">
                <div className="name">Order price</div>
                <div className="price">{`$${clientOrderData.orderPrice}`}</div>
            </div>
            <div className="price-row">
                <div className="name">Discount for promo code</div>
                {clientOrderData.discount === 0 ? <div>No</div>
                    : <div>{`$${(clientOrderData.discount * clientOrderData.orderPrice).toFixed(2)}`}</div>}
            </div>
            <RenderDelivery clientOrderData={clientOrderData}/>
            <div className="price-row total">
                <div className="name">Total</div>
                <div className="price">{`$${(clientOrderData.orderPrice - clientOrderData.discount
                    * clientOrderData.orderPrice + clientOrderData.deliveryPrice).toFixed(2) }`}</div>
            </div>
        </div>
    );
}

export default OrderPriceWripper