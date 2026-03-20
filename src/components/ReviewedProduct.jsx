
function ReviewedProduct({ imageSrc, name, currentPrice, oldPrice }) {
    return (
        <div className="product">
            <div className="image">
                <img src={imageSrc} alt="" />
            </div>
            <div className="info">
                <div className="name">{name}</div>
                <div className="price">
                    <div className="current-price">{`$${currentPrice}`}</div>
                    <div className="old-price">{`$${oldPrice}`}</div>
                </div>
            </div>
        </div>
    );
}

export default ReviewedProduct