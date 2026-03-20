import { useState } from 'react'

import ReviewedProduct from '../components/ReviewedProduct'

function ReviewedProducts() {
    const [reviewedProduct, setReviewedProduct] = useState([
        { id: 1, imageSrc: "", name: "Retro style handbag", currentPrice: 35.99, oldPrice: 59.99 },
        { id: 2, imageSrc: "", name: "Warm casual sweater", currentPrice: 35.99, oldPrice: '' },
        { id: 3, imageSrc: "", name: "Textured turtleneck with zip", currentPrice: 35.99, oldPrice: '' }
    ]);

    return (
        <div className="sidebar-item">
            <div className="sidebar-title">Reviewed By You</div>
            <div className="sidebar-content">
                <div className="reviewed-products">
                    {reviewedProduct.map((product) => (
                        <ReviewedProduct key={product.id} name={product.name} currentPrice={product.currentPrice} oldPrice={product.oldPrice} />
                    ))}
                </div>
            </div>
        </div>
    );
}

export default ReviewedProducts