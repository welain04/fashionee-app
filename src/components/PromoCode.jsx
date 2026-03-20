
import buttonArrow from '../assets/icon/button-arrow.svg'

function PromoCode() {
    return (
        <div className="promo-code">
            <input type="text" name="promo-code" className="input" placeholder="Enter promo code" />
            <div className="button-wrapper">
                <button className="button">
                    <img src={buttonArrow} alt="button-icon" />
                </button>
                <div className="vertical-line"></div>
            </div>
        </div>
    );
}

export default PromoCode