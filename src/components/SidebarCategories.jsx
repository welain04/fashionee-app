import { useState } from 'react'

import SidebarCategoriesItem from '../components/SidebarCategoriesItem'

const CATEGORIES = [
    { id: 1, className: 'item', name: 'All' },
    { id: 2, className: 'item active', name: 'Men' },
    { id: 3, className: 'item', name: 'Women' },
    { id: 4, className: 'item', name: 'Accessories' },
    { id: 5, className: 'item', name: 'New Arrivals' }
]

function SidebarCategories() {

    return (
        <div className="sidebar-item">
            <div className="sidebar-title">Categories</div>
            <div className="sidebar-content">
                <ul className="custom-list">
                    {CATEGORIES.map((category) => (
                        <SidebarCategoriesItem key={category.id} className={category.className} name={category.name} />
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default SidebarCategories