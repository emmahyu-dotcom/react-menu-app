import React from "react";
import MenuItem from "../MenuItem";

const Menu = ({menuName, MenuItems}) => {
    return (
        <div className="menu">
            <h1>{menuName} Menu</h1>

            <div className="menuItems">
                {MenuItems.map((item) => (
                    <MenuItem key={item.itemId} {...item} />
                ))}
            </div>
        </div>
    );
};

export default Menu;