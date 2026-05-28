import React, { useState, useEffect, useContext } from "react";
import AddProduct from "../components/AddProduct";
import UpdateProduct from "../components/UpdateProduct";
import AuthContext from "../AuthContext";

function Inventory() {
  const [showProductModal, setShowProductModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [updateProduct, setUpdateProduct] = useState([]);
  const [products, setAllProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [updatePage, setUpdatePage] = useState(true);

  const [filter, setFilter] = useState("all");

  const authContext = useContext(AuthContext);

  useEffect(() => {
    fetchProductsData();
  }, [updatePage]);

  const fetchProductsData = () => {
    fetch(`http://localhost:4000/api/product/get/${authContext.user}`)
      .then((response) => response.json())
      .then((data) => {
        setAllProducts(data);
      })
      .catch((err) => console.log(err));
  };

  const fetchSearchData = (value) => {
    fetch(`http://localhost:4000/api/product/search?searchTerm=${value}&userId=${authContext.user}`)
      .then((response) => response.json())
      .then((data) => {
        setAllProducts(data);
      })
      .catch((err) => console.log(err));
  };

  const addProductModalSetting = () => {
    setShowProductModal(!showProductModal);
  };

  const updateProductModalSetting = (selectedProductData) => {
    setUpdateProduct(selectedProductData);
    setShowUpdateModal(!showUpdateModal);
  };

  // ✅ DELETE
  const deleteItem = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await fetch(`http://localhost:4000/api/product/delete/${id}`, {
          method: "DELETE",
        });

        setAllProducts((prev) =>
          prev.filter((item) => item._id !== id)
        );

      } catch (error) {
        console.log("Delete error:", error);
      }
    }
  };

  const handlePageUpdate = () => {
    setUpdatePage(!updatePage);
  };

  const handleSearchTerm = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (value) {
      fetchSearchData(value);
    } else {
      fetchProductsData();
    }
  };

  const today = new Date();

  const expiredProducts = products.filter(
    (p) => p.expiryDate && new Date(p.expiryDate) < today
  );

  const nearExpiryProducts = products.filter(
    (p) =>
      p.expiryDate &&
      new Date(p.expiryDate) > today &&
      new Date(p.expiryDate) - today <= 7 * 24 * 60 * 60 * 1000
  );

  // 🔔 NOTIFICATION SYSTEM (NEW)
  useEffect(() => {
    if (!sessionStorage.getItem("notified")) {

      if (expiredProducts.length > 0) {
        alert(`⚠ ${expiredProducts.length} products are expired!`);
      }

      if (nearExpiryProducts.length > 0) {
        alert(`⏳ ${nearExpiryProducts.length} products are near expiry!`);
      }

      sessionStorage.setItem("notified", "true");
    }
  }, [products]);

  const filteredProducts = products.filter((item) => {
    const expDate = new Date(item.expiryDate);

    if (filter === "expired") {
      return item.expiryDate && expDate < today;
    }

    if (filter === "near") {
      return (
        item.expiryDate &&
        expDate > today &&
        expDate - today <= 7 * 24 * 60 * 60 * 1000
      );
    }

    return true;
  });

  return (
    <div className="col-span-12 lg:col-span-10 flex justify-center">
      <div className="flex flex-col gap-5 w-11/12 p-4">
        
        {/* FILTER UI */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-6">
          
          <h2
            className={`cursor-pointer font-bold flex items-center gap-2 ${
              filter === "expired" ? "text-red-700 underline" : "text-red-600"
            }`}
            onClick={() => setFilter("expired")}
          >
            ⚠️ Expired Products: {expiredProducts.length}
          </h2>

          <h2
            className={`cursor-pointer font-bold flex items-center gap-2 ${
              filter === "near" ? "text-yellow-700 underline" : "text-yellow-600"
            }`}
            onClick={() => setFilter("near")}
          >
            ⌛ Near Expiry: {nearExpiryProducts.length}
          </h2>

          <h2
            className={`cursor-pointer font-bold ${
              filter === "all" ? "underline text-gray-800" : "text-gray-600"
            }`}
            onClick={() => setFilter("all")}
          >
            Show All
          </h2>
        </div>

        {showProductModal && (
          <AddProduct addProductModalSetting={addProductModalSetting} handlePageUpdate={handlePageUpdate} />
        )}
        {showUpdateModal && (
          <UpdateProduct updateProductData={updateProduct} updateModalSetting={updateProductModalSetting} handlePageUpdate={handlePageUpdate} />
        )}

        <div className="overflow-x-auto rounded-xl border bg-white border-gray-200 shadow-sm">
          <div className="flex justify-between items-center p-4 border-b border-gray-100">
            <div className="flex gap-4 items-center">
              <span className="font-bold text-xl text-gray-900">Products</span>
              <input
                className="border border-gray-300 p-2 text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                type="text"
                placeholder="Search here..."
                value={searchTerm}
                onChange={handleSearchTerm}
              />
            </div>
            <button
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-semibold text-sm transition-all"
              onClick={addProductModalSetting}
            >
              Add Product
            </button>
          </div>

          <table className="min-w-full">
            <thead>
              <tr className="bg-white border-b-2 border-gray-100">
                <th className="px-6 py-4 text-left text-sm font-bold text-black uppercase">Product</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-black uppercase">Manufacturer</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-black uppercase">Stock</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-black uppercase">Batch</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-black uppercase">MFG Date</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-black uppercase">Expiry</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-black uppercase">Status</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-black uppercase">Action</th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-100">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan="8" className="px-6 py-12 text-center text-gray-500 font-medium">
                    No Products Found
                  </td>
                </tr>
              ) : (
                filteredProducts.map((item) => {
                  const isExpired = item.expiryDate && new Date(item.expiryDate) < today;

                  return (
                    <tr key={item._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">{item.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{item.manufacturer}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{item.stock}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{item.batchNo || "-"}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {item.mfgDate ? new Date(item.mfgDate).toLocaleDateString() : "-"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {item.expiryDate ? new Date(item.expiryDate).toLocaleDateString() : "-"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold">
                        <span className={isExpired ? "text-red-600" : "text-green-600"}>
                          {isExpired ? "Expired" : "Valid"}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <span
                          onClick={() => updateProductModalSetting(item)}
                          className="text-green-600 cursor-pointer hover:underline mr-4"
                        >
                          Edit
                        </span>
                        <span
                          onClick={() => deleteItem(item._id)}
                          className="text-red-600 cursor-pointer hover:underline"
                        >
                          Delete
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Inventory;