function SidebarColorsItem({ id, name, value, colorName }) {
    return (
        <div className="color">
            <input type="checkbox" className="color-checkbox" id={id} name={name} value={value} />
            <label htmlFor={id} className="color-name">{colorName}</label>
        </div>
    );
}

export default SidebarColorsItem