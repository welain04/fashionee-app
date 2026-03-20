import PageTitle from './PageTitle'

import gridSquareTwelve from '../assets/icon/grid-square-twelve.svg'

function ContentBlock({ page, onPageChange }) {
    return (
        <>
            <div className="store-description">
                <div className="description-left">
                    <img src={gridSquareTwelve} alt="grid-square-twelve" />
                </div>
                <div className="container">
                    <div className="shop-info">
                        <PageTitle currentPage={page} />
                        <div className="menu">
                            <button className="menu-item" onClick={() => onPageChange('cart')}>
                                <span>Cart</span>
                            </button>
                            <button className="menu-item" onClick={() => onPageChange('showcase')}>
                                <span>Shop</span>
                            </button>
                        </div>
                    </div>
                    <div className="line"></div>
                </div>
                <div className="description-right"></div>
            </div >
        </>
    )
}

export default ContentBlock


