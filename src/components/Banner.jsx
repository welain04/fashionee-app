import seasonSale from '../assets/images/season-sale.svg'

function Banner() {
    return (
        <div className="banner">
            <a href="#">
                <img src={seasonSale} alt="Season Sale Banner" />
            </a>
        </div>
    );
}

export default Banner