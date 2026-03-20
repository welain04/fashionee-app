import SidebarCategories from '../components/SidebarCategories'
import SidebarPrice from '../components/SidebarPrice'
import SidebarColors from '../components/SidebarColors'
import ButtonApplyFilter from '../components/ButtonApplyFilter'
import ReviewedProducts from '../components/ReviewedProducts'

function SidebarItems() {
    return (
        <>
            <SidebarCategories />
            <SidebarPrice />
            <SidebarColors />
            <ButtonApplyFilter />
            <ReviewedProducts />
        </>
    )
}

export default SidebarItems


