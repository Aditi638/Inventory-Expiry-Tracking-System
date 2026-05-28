import React, { useState, useEffect, useContext } from "react";
import AddPurchaseDetails from "../components/AddPurchaseDetails";
import AuthContext from "../AuthContext";

function PurchaseDetails() {
  const [showPurchaseModal, setPurchaseModal] = useState(false);
  const [purchase, setAllPurchaseData] = useState([]);
  const [products, setAllProducts] = useState([]);
  const [updatePage, setUpdatePage] = useState(true);
  
  // ✅ Edit ke liye state add ki gayi hai
  const [editPurchaseData, setEditPurchaseData] = useState(null);

  const authContext = useContext(AuthContext);

  useEffect(() => {
    fetchPurchaseData();
    fetchProductsData();
  }, [updatePage]);

  // Fetching Data of All Purchase items
  const fetchPurchaseData = () => {
    fetch(`http://localhost:4000/api/purchase/get/${authContext.user}`)
      .then((response) => response.json())
      .then((data) => {
        setAllPurchaseData(data);
      })
      .catch((err) => console.log(err));
  };

  // Fetching Data of All Products
  const fetchProductsData = () => {
    fetch(`http://localhost:4000/api/product/get/${authContext.user}`)
      .then((response) => response.json())
      .then((data) => {
        setAllProducts(data);
      })
      .catch((err) => console.log(err));
  };

  // Modal for Purchase Add/Edit
  const addSaleModalSetting = () => {
    setPurchaseModal(!showPurchaseModal);
    if(showPurchaseModal) setEditPurchaseData(null); // Modal close hone par data clear karein
  };

  // ✅ Handle Edit Click
  const handleEditClick = (data) => {
    setEditPurchaseData(data);
    setPurchaseModal(true);
  };

  // ✅ Handle Delete Purchase
  const deletePurchase = (id) => {
    if (window.confirm("Are you sure you want to delete this purchase?")) {
      fetch(`http://localhost:4000/api/purchase/delete/${id}`, { method: "DELETE" })
        .then(() => setUpdatePage(!updatePage))
        .catch((err) => console.log(err));
    }
  };

  // Handle Page Update
  const handlePageUpdate = () => {
    setUpdatePage(!updatePage);
  };

  return (
    <div className="col-span-12 lg:col-span-10 flex justify-center p-4">
      <div className="flex flex-col gap-5 w-11/12">
        {showPurchaseModal && (
          <AddPurchaseDetails
            addSaleModalSetting={addSaleModalSetting}
            products={products}
            handlePageUpdate={handlePageUpdate}
            authContext={authContext}
            editPurchaseData={editPurchaseData} // ✅ Edit data modal ko bhej rahe hain
          />
        )}
        
        {/* Table */}
        <div className="overflow-x-auto rounded-xl border bg-white border-gray-200 shadow-sm">
          <div className="flex justify-between items-center p-4 border-b">
            <span className="font-bold text-xl">Purchase Details</span>
            <button
              className="bg-blue-600 text-white px-4 py-2 rounded font-semibold text-sm hover:bg-blue-700 transition-colors"
              onClick={addSaleModalSetting}
            >
              Add Purchase
            </button>
          </div>

          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="px-4 py-3 text-left font-bold text-gray-700">Product Name</th>
                <th className="px-4 py-3 text-left font-bold text-gray-700">Quantity Purchased</th>
                <th className="px-4 py-3 text-left font-bold text-gray-700">Purchase Date</th>
                <th className="px-4 py-3 text-left font-bold text-gray-700">Total Purchase Amount</th>
                <th className="px-4 py-3 text-left font-bold text-gray-700">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {purchase.map((element) => (
                <tr key={element._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-medium text-gray-900">
                    {element.ProductID?.name || "N/A"}
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    {element.QuantityPurchased}
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    {new Date(element.PurchaseDate).toLocaleDateString() === new Date().toLocaleDateString()
                      ? "Today"
                      : element.PurchaseDate}
                  </td>
                  <td className="px-4 py-3 font-bold text-gray-900">
                    ₹{element.TotalPurchaseAmount}
                  </td>
                  {/* ✅ Action Buttons - Semibold and Spaced like Sales Page */}
                  <td className="px-4 py-3">
                    <div className="flex gap-6 items-center">
                      <button 
                        onClick={() => handleEditClick(element)}
                        className="text-green-600 hover:underline font-semibold"
                      >
                        Edit
                      </button>
                      <button 
                        onClick={() => deletePurchase(element._id)}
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

export default PurchaseDetails;