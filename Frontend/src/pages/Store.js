import React, { useState, useEffect, useContext } from "react";
import AddStore from "../components/AddStore";
import AuthContext from "../AuthContext";

function Store() {
  const [showModal, setShowModal] = useState(false);
  const [stores, setAllStores] = useState([]);
  const [editStoreData, setEditStoreData] = useState(null); // ✅ Edit ke liye state

  const authContext = useContext(AuthContext);

  // ✅ 1. DATA FETCH KARNA
  const fetchData = async () => {
    try {
      const res = await fetch(
        `http://localhost:4000/api/store/get/${authContext.user}`
      );
      const data = await res.json();
      if (Array.isArray(data)) {
        setAllStores(data);
      } else {
        setAllStores([]);
      }
    } catch (err) {
      console.log("FETCH ERROR:", err);
      setAllStores([]);
    }
  };

  useEffect(() => {
    if (authContext.user) {
      fetchData();
    }
  }, [authContext.user]);

  // ✅ 2. MODAL OPEN (ADD MODE)
  const openModal = () => {
    setEditStoreData(null); // Clear data taaki fresh form khule
    setShowModal(true);
  };

  // ✅ 3. MODAL OPEN (EDIT MODE)
  const handleEditClick = (data) => {
    setEditStoreData(data); // Purana data state mein save karein
    setShowModal(true);      // Modal khol dein
  };

  // ✅ 4. MODAL CLOSE + REFRESH
  const closeModal = () => {
    setShowModal(false);
    setEditStoreData(null);
    fetchData(); 
  };

  // ✅ 5. DELETE STORE FUNCTION
  const deleteStore = async (id) => {
    if (window.confirm("Do you want to delete this store?")) {
      try {
        const res = await fetch(`http://localhost:4000/api/store/delete/${id}`, {
          method: "DELETE",
        });
        if (res.ok) {
          alert("Store Deleted ✅");
          fetchData(); // List refresh
        } else {
          alert("Delete failed ❌");
        }
      } catch (err) {
        console.log("Delete Error:", err);
      }
    }
  };

  return (
    <div className="col-span-12 lg:col-span-10 flex justify-center">
      <div className="flex flex-col gap-5 w-11/12 p-4">
        
        {/* HEADER SECTION */}
        <div className="flex justify-between items-center pb-2">
          <h1 className="font-bold text-2xl text-gray-900">Manage Store</h1>
          <button
            onClick={openModal}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-semibold text-sm transition-all"
          >
            Add Store
          </button>
        </div>

        {/* MODAL CALL */}
        {showModal && (
          <AddStore
            addProductModalSetting={closeModal}
            editData={editStoreData} // ✅ Edit data pass ho raha hai
          />
        )}

        {/* TABLE SECTION */}
        <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-gray-200">
          <table className="min-w-full">
            <thead>
              <tr className="bg-white border-b-2 border-gray-100">
                <th className="px-6 py-4 text-left text-sm font-bold text-black uppercase tracking-wider">Store Name</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-black uppercase tracking-wider">City</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-black uppercase tracking-wider">Address</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-black uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-black uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            
            <tbody className="bg-white divide-y divide-gray-100">
              {stores.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-gray-500 font-medium">No Stores Found.</td>
                </tr>
              ) : (
                stores.map((element) => (
                  <tr key={element._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">{element.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{element.city}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{element.address}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 font-semibold">{element.category}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      {/* ✅ Edit Button connected */}
                      <span 
                        className="text-green-600 cursor-pointer hover:underline mr-4"
                        onClick={() => handleEditClick(element)}
                      >
                        Edit
                      </span>
                      {/* ✅ Delete Button connected */}
                      <span 
                        className="text-red-600 cursor-pointer hover:underline"
                        onClick={() => deleteStore(element._id)}
                      >
                        Delete
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Store;