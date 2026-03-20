import { useState } from 'react'

import SidebarColorsItem from '../components/SidebarColorsItem'

const COLORS = [
    { id: "black", name: "black", value: "black", colorName: "Black" },
    { id: "blue", name: "blue", value: "blue", colorName: "Blue" },
    { id: "red", name: "red", value: "red", colorName: "Red" },
    { id: "yellow", name: "yellow", value: "yellow", colorName: "Yellow" },
    { id: "green", name: "green", value: "green", colorName: "Green" },
]

function SidebarColors() {
    return (
        <div className="sidebar-item">
            <div className="sidebar-title">Colors</div>
            <div className="sidebar-content">
                <div className="colors">
                    {COLORS.map((color) => (
                        <SidebarColorsItem key={color.id} id={color.id} name={color.name} value={color.value} colorName={color.colorName} />
                    ))}
                </div>
            </div>
        </div>
    );
}

export default SidebarColors