import ProductButtonForBuy from './ProductButtonForBuy'

import favoriteGray from '../assets/icon/favorite_gray.svg'
import favoriteRed from '../assets/icon/favorite_red.svg'

function ProductCard({ product, favorites, setFavorites, cart, setCart }) {

    const isFavoriteProduct = favorites.includes(product.id);

    const toggleFavorite = (productId) => {
        setFavorites((prev) => {
            if (prev.includes(productId)) {
                return prev.filter((id) => id !== productId);
            }
            return [...prev, productId];
        })
    }

    return (
        <div className="product">
            <div className="photo">
                <img className="product-photo" src={product.image} alt="product photo" />
                <div className="top-bar">
                    <div className="labels">
                        {product.isSale === true && <div className="label sale">Sale</div>}
                        {product.isNew === true && <div className="label new">New</div>}
                    </div>
                    <button className="favorite" onClick={() => toggleFavorite(product.id)} >
                        <img
                            src={isFavoriteProduct ? favoriteRed : favoriteGray}
                            alt={isFavoriteProduct ? "favorite Red" : "favorite Gray"}
                        />
                    </button>
                </div>
            </div>
            <div className="info">
                <div className="name">{product.name}</div>
                <div className="price">
                    <div className="current-price">{`$${product.price}`}</div>
                    {product.oldPrice && <div className="old-price">{`$${product.oldPrice}`}</div>}
                </div>
            </div>
            <ProductButtonForBuy product={product} cart={cart} setCart={setCart} />
        </div>
    );
}

export default ProductCard