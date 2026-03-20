import shopLogo from '../assets/icon/logo.svg'
import arrow from '../assets/icon/arrow.svg'
import arrowPink from '../assets/icon/arrow-pink.svg'
import search from '../assets/icon/search.svg'
import profile from '../assets/icon/profile.svg'
import favorite from '../assets/icon/favorite_gray.svg'
import cart from '../assets/icon/cart.svg'


function Header({onPageChange, favoritesCounter, CartCounter}) {
    return (
        <>
            <header className="header open">
                <div className="left-side">
                    <div className="logo-container">
                        <div className="burger-menu">
                            <input type="checkbox" id="burger-checkbox" className="burger-checkbox" />
                            <label htmlFor="burger-checkbox" className="burger"></label>
                            <ul className="drop-down-menu">
                                <li><img src={shopLogo} alt="logo" /></li>
                                <li><a href="#">Home</a></li>
                                <li><a href="#">Pages</a></li>
                                <li><a href="#">Shop</a></li>
                                <li><a href="#">Blog</a></li>
                                <li><a href="#">Contact</a></li>
                            </ul>
                        </div>
                        <div className="logo">
                            <img src={shopLogo} alt="logo" />
                        </div>
                    </div>
                    <div className="menu menu-header">
                        <div className="menu-item">
                            <span>Home</span>
                        </div>
                        <div className="menu-item">
                            <span>Pages</span>
                            <img src={arrow} alt="" className="arrow-default" />
                            <img src={arrowPink} alt="" className="arrow-hover" />
                        </div>
                        <div className="menu-item">
                            <span>Shop</span>
                            <img src={arrow} alt="" className="arrow-default" />
                            <img src={arrowPink} alt="" className="arrow-hover" />
                        </div>
                        <div className="menu-item">
                            <span>Blog</span>
                        </div>
                        <div className="menu-item">
                            <span>Contact</span>
                        </div>
                    </div>
                </div>
                <div className="right-side">
                    <div className="header-icon">
                        <img src={search} alt="" />
                    </div>
                    <div className="header-icon">
                        <img src={profile} alt="" />
                    </div>
                    <div className="header-icon">
                        <img src={favorite} alt="" />
                        <div className="counter">{favoritesCounter}</div>
                    </div>
                    <button className="header-icon" onClick={() => onPageChange('cart')}>
                        <img src={cart} alt="" />
                        <div className="counter">{CartCounter}</div>
                    </button>
                </div>
            </header>
        </>
    )
}

export default Header