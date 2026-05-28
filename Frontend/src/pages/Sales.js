import React, { useState, useEffect, useContext } from "react";
import AddSale from "../components/AddSale";
import AuthContext from "../AuthContext";

function Sales() {
  const [showSaleModal, setShowSaleModal] = useState(false);
  const [sales, setAllSalesData] = useState([]);
  const [products, setAllProducts] = useState([]);
  const [stores, setAllStores] = useState([]);
  const [updatePage, setUpdatePage] = useState(true);
  
  // Edit ke liye state
  const [editSaleData, setEditSaleData] = useState(null);

  const authContext = useContext(AuthContext);

  useEffect(() => {
    fetchSalesData();
    fetchProductsData();
    fetchStoresData();
  }, [updatePage]);

  const fetchSalesData = () => {
    fetch(`http://localhost:4000/api/sales/get/${authContext.user}`)
      .then((res) => res.json())
      .then((data) => setAllSalesData(data))
      .catch((err) => console.log(err));
  };

  const fetchProductsData = () => {
    fetch(`http://localhost:4000/api/product/get/${authContext.user}`)
      .then((res) => res.json())
      .then((data) => setAllProducts(data));
  };

  const fetchStoresData = () => {
    fetch(`http://localhost:4000/api/store/get/${authContext.user}`)
      .then((res) => res.json())
      .then((data) => setAllStores(data));
  };

  const handleEditClick = (data) => {
    setEditSaleData(data);
    setShowSaleModal(true);
  };

  const deleteSale = (id) => {
    if (window.confirm("Delete this sale?")) {
      fetch(`http://localhost:4000/api/sales/delete/${id}`, { method: "DELETE" })
        .then(() => setUpdatePage(!updatePage))
        .catch((err) => console.log(err));
    }
  };

  return (
    <div className="col-span-12 lg:col-span-10 flex justify-center p-4">
      <div className="flex flex-col gap-5 w-11/12">
        {showSaleModal && (
          <AddSale
            addSaleModalSetting={() => {
                setShowSaleModal(false);
                setEditSaleData(null); 
            }}
            products={products}
            stores={stores}
            handlePageUpdate={() => setUpdatePage(!updatePage)}
            authContext={authContext}
            editSaleData={editSaleData} 
          />
        )}

        <div className="overflow-x-auto rounded-xl border bg-white border-gray-200 shadow-sm">
          <div className="flex justify-between items-center p-4 border-b">
            <span className="font-bold text-xl">Sales</span>
            <button 
              className="bg-blue-600 text-white px-4 py-2 rounded font-semibold"
              onClick={() => setShowSaleModal(true)}
            >
              Add Sales
            </button>
          </div>

          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="px-4 py-3 text-left font-bold text-gray-700">Product</th>
                <th className="px-4 py-3 text-left font-bold text-gray-700">Store</th>
                <th className="px-4 py-3 text-left font-bold text-gray-700">Sold</th>
                <th className="px-4 py-3 text-left font-bold text-gray-700">Date</th>
                <th className="px-4 py-3 text-left font-bold text-gray-700">Amount</th>
                <th className="px-4 py-3 text-left font-bold text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {sales && sales.map((item) => (
                <tr key={item._id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{item.ProductID?.name || "N/A"}</td>
                  <td className="px-4 py-3 text-gray-600">{item.StoreID?.name || "N/A"}</td>
                  <td className="px-4 py-3 text-gray-600">{item.StockSold}</td>
                  <td className="px-4 py-3 text-gray-600">{item.SaleDate}</td>
                  <td className="px-4 py-3 font-bold text-green-600">₹{item.TotalSaleAmount}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-6 items-center"> {/* Gap 6 aur alignment set kiya */}
                      {/* ✅ Edit Button - Semibold kiya hai Manage Store ki tarah */}
                      <button 
                        onClick={() => handleEditClick(item)}
                        className="text-green-600 hover:underline font-semibold"
                      >
                        Edit
                      </button>

                      {/* ✅ Delete Button - Semibold kiya hai Manage Store ki tarah */}
                      <button 
                        onClick={() => deleteSale(item._id)}
                        className="text-red-600 hover:underline font-semibold"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Sales;