import { Fragment, useContext, useEffect, useState } from "react";
import { Disclosure, Menu, Transition } from "@headlessui/react";
import { Bars3Icon, BellIcon, XMarkIcon } from "@heroicons/react/24/outline";
import AuthContext from "../AuthContext";
import { Link, useNavigate } from "react-router-dom"; // ✅ ADD

const navigation = [
  { name: "Dashboard", href: "/", current: true },
  { name: "Inventory", href: "/inventory", current: false },
  { name: "Purchase Details", href: "/purchase-details", current: false },
  { name: "Sales", href: "/sales", current: false },
  { name: "Manage Store", href: "/manage-store", current: false },
];

const userNavigation = [{ name: "Sign out", href: "./login" }];

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function Header() {
  const authContext = useContext(AuthContext);
  const localStorageData = JSON.parse(localStorage.getItem("user"));

  const [notifications, setNotifications] = useState([]);
  const [openNotif, setOpenNotif] = useState(false);

  const navigate = useNavigate(); // ✅ ADD

  // 🔥 CLICK HANDLER
  const handleNotificationClick = (text) => {
    setOpenNotif(false); // dropdown band

    if (text.includes("expired")) {
      navigate("/inventory?filter=expired");
    } else if (text.includes("near")) {
      navigate("/inventory?filter=near");
    } else if (text.includes("low")) {
      navigate("/inventory?filter=low");
    }
  };

  // 🔥 AUTO REFRESH NOTIFICATIONS
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(
          `http://localhost:4000/api/product/get/${authContext.user}`
        );
        const data = await res.json();

        const today = new Date();

        const expired = data.filter(
          (p) => p.expiryDate && new Date(p.expiryDate) < today
        );

        const near = data.filter(
          (p) =>
            p.expiryDate &&
            new Date(p.expiryDate) > today &&
            new Date(p.expiryDate) - today <=
              7 * 24 * 60 * 60 * 1000
        );

        const lowStock = data.filter((p) => p.stock < 10);

        let notifArray = [];

        if (expired.length > 0) {
          notifArray.push(`⚠️ ${expired.length} expired products`);
        }

        if (near.length > 0) {
          notifArray.push(`⌛ ${near.length} near expiry`);
        }

        if (lowStock.length > 0) {
          notifArray.push(`📦 ${lowStock.length} low stock items`);
        }

        setNotifications(notifArray);
      } catch (err) {
        console.log(err);
      }
    };

    if (authContext.user) {
      fetchProducts();
      const interval = setInterval(fetchProducts, 5000);
      return () => clearInterval(interval);
    }
  }, [authContext.user]);

  return (
    <div className="min-h-full">
      <Disclosure as="nav" className="bg-gray-800">
        {({ open }) => (
          <>
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex h-16 items-center justify-between">

                {/* LOGO */}
                <div className="flex items-center">
                  <div className="flex-shrink-0 flex items-center gap-2">
                    <img
                      className="h-8 w-8"
                      src={require("../assets/logo.png")}
                      alt="logo"
                    />
                    <span className="text-white font-bold">
                      Inventory and Expiry Tracking System
                    </span>
                  </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="hidden md:block">
                  <div className="ml-4 flex items-center gap-4">

                    {/* 🔔 NOTIFICATION */}
                    <div className="relative">
                      <button
                        onClick={() => setOpenNotif(!openNotif)}
                        className="relative rounded-full bg-gray-800 p-1 text-gray-400 hover:text-white"
                      >
                        <BellIcon className="h-6 w-6" />

                        {notifications.length > 0 && (
                          <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full"></span>
                        )}
                      </button>

                      {/* DROPDOWN */}
                      {openNotif && (
                        <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg p-3 z-50">
                          <h3 className="font-bold mb-2">Notifications</h3>

                          {notifications.length === 0 ? (
                            <p className="text-gray-500 text-sm">
                              No notifications
                            </p>
                          ) : (
                            notifications.map((n, i) => (
                              <p
                                key={i}
                                className="text-sm border-b py-1 cursor-pointer hover:bg-gray-100"
                                onClick={() => handleNotificationClick(n)} // ✅ CLICK
                              >
                                {n}
                              </p>
                            ))
                          )}
                        </div>
                      )}
                    </div>

                    {/* PROFILE */}
                    <Menu as="div" className="relative">
                      <Menu.Button className="flex items-center">
                        <img
                          className="h-8 w-8 rounded-full"
                          src={localStorageData.imageUrl}
                          alt="profile"
                        />
                      </Menu.Button>

                      <Transition as={Fragment}>
                        <Menu.Items className="absolute right-0 mt-2 w-40 bg-white rounded-md shadow-lg">
                          {userNavigation.map((item) => (
                            <Menu.Item key={item.name}>
                              {({ active }) => (
                                <Link
                                  to={item.href}
                                  className="block px-4 py-2 text-sm text-gray-700"
                                >
                                  <span onClick={() => authContext.signout()}>
                                    {item.name}
                                  </span>
                                </Link>
                              )}
                            </Menu.Item>
                          ))}
                        </Menu.Items>
                      </Transition>
                    </Menu>

                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </Disclosure>
    </div>
  );
}