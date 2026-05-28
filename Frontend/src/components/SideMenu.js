import React from "react";
import { NavLink } from "react-router-dom";

function SideMenu() {
  const userRaw = localStorage.getItem("user");
  const localStorageData = userRaw ? JSON.parse(userRaw) : null;

  // ✅ 1. Pure Link (Text + Background) ka style
  const getLinkClass = ({ isActive }) => {
    const baseClass = "flex items-center gap-2 rounded-lg px-4 py-2 transition-all duration-200 text-sm font-medium";
    const activeClass = "bg-blue-100 text-blue-600 font-bold shadow-sm";
    const inActiveClass = "text-gray-500 hover:bg-gray-100 hover:text-gray-700";
    
    return isActive ? `${baseClass} ${activeClass}` : `${baseClass} ${inActiveClass}`;
  };

  // ✅ 2. Sirf Icon (Image) ka style badalne ke liye function
  const getIconStyle = (isActive) => ({
    filter: isActive ? "none" : "grayscale(100%) opacity(0.6)",
    transition: "filter 0.3s ease"
  });

  if (!localStorageData) return null;

  return (
    <div className="h-full flex flex-col justify-between bg-white hidden lg:flex border-r border-gray-100 shadow-sm">
      <div className="px-4 py-6">
        <div className="mb-8 px-4">
           <h1 className="text-blue-600 font-bold text-xl tracking-tight">Inventory MS</h1>
        </div>

        <nav aria-label="Main Nav" className="flex flex-col space-y-2">
          
          {/* Dashboard */}
          <NavLink to="/" end className={getLinkClass}>
            {({ isActive }) => (
              <>
                <img style={getIconStyle(isActive)} className="w-5 h-5" alt="dashboard-icon" src={require("../assets/dashboard-icon.png")} />
                <span> Dashboard </span>
              </>
            )}
          </NavLink>

          {/* Inventory */}
          <NavLink to="/inventory" end className={getLinkClass}>
            {({ isActive }) => (
              <>
                <img style={getIconStyle(isActive)} className="w-5 h-5" alt="inventory-icon" src={require("../assets/inventory-icon.png")} />
                <span> Inventory </span>
              </>
            )}
          </NavLink>

          {/* Purchase Details */}
          <NavLink to="/purchase-details" className={getLinkClass}>
            {({ isActive }) => (
              <>
                <img style={getIconStyle(isActive)} className="w-5 h-5" alt="purchase-icon" src={require("../assets/supplier-icon.png")} />
                <span> Purchase Details</span>
              </>
            )}
          </NavLink>

          {/* Sales */}
          <NavLink to="/sales" className={getLinkClass}>
            {({ isActive }) => (
              <>
                <img style={getIconStyle(isActive)} className="w-5 h-5" alt="sale-icon" src={require("../assets/supplier-icon.png")} />
                <span> Sales</span>
              </>
            )}
          </NavLink>

          {/* Manage Store */}
          <NavLink to="/manage-store" className={getLinkClass}>
            {({ isActive }) => (
              <>
                <img style={getIconStyle(isActive)} className="w-5 h-5" alt="store-icon" src={require("../assets/order-icon.png")} />
                <span> Manage Store </span>
              </>
            )}
          </NavLink>

        </nav>
      </div>

      {/* Profile Section */}
      <div className="border-t border-gray-100 bg-gray-50 p-4">
        <div className="flex items-center gap-3">
          <img
            alt="Profile"
            src={localStorageData.imageUrl || "https://via.placeholder.com/40"}
            className="h-10 w-10 rounded-full object-cover border-2 border-white shadow-sm"
          />
          <div className="overflow-hidden">
            <p className="text-xs">
              <strong className="block font-semibold text-gray-900 truncate">
                {localStorageData.firstName} {localStorageData.lastName}
              </strong>
              <span className="text-gray-500 truncate block"> {localStorageData.email} </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SideMenu;