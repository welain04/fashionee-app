import PromoCode from '../components/PromoCode'
import FindUs from '../components/FindUs'

function PromoCodeWrapper() {
    return (
        <div className="promo-code-wrapper">
            <div className="info">
                <div className="title">You have a promo code?</div>
                <div className="description">To receive up-to-date promotional codes, subscribe to us on social networks.</div>
                <PromoCode />
                <FindUs />
            </div>
        </div>
    );
}

export default PromoCodeWrapper