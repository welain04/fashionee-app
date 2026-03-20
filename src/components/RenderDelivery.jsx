    function RenderDelivery({ clientOrderData }) {
    if (clientOrderData.delivery) {
        return (
            <div className="price-row delimiter">
                <div className="name">
                    Delivery <span className="addition">`({clientOrderData.deliveryData})`</span>
                </div>
                <div className="price">{`$${clientOrderData.deliveryPrice}`}</div>
            </div>
        );
    } else {
        return (
            <div className="price-row delimiter">
                <div className="name">
                    Delivery <span className="addition">`(No delivery)`</span>
                </div>
                <div className="price">$0</div>
            </div>
        );
    }
}

export default RenderDelivery