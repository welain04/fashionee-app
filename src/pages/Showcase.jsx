import SidebarItems from '../components/SidebarItems'
import Products from '../components/products'
import SortAndCount from '../components/SortAndCount'
import Pagination from '../components/Pagination'
import Banner from '../components/Banner'
import Search from '../components/Search'

function Showcase({ favorites, setFavorites, cart, setCart, products }) {
    return (
        <>
            <div className="container">
                <div className="shop">
                    <div className="sidebar">
                        <Search />
                        <SidebarItems />
                        <Banner />
                    </div>
                    <div className="products-wrapper">
                        <SortAndCount />
                        <Products favorites={favorites} setFavorites={setFavorites}
                            cart={cart} setCart={setCart} products={products} />
                        <Pagination />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Showcase