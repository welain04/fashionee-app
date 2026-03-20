const TITLES = {
        cart: 'Cart',
        showcase: 'Shop'
    };

function PageTitle({ currentPage }) {
    return <div className="shop-name">{TITLES[currentPage] || ''}</div>
}

export default PageTitle
