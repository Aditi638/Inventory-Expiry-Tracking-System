import { Fragment, useState, useContext, useEffect } from "react";
import { Dialog, Transition } from "@headlessui/react";
import AuthContext from "../AuthContext";

export default function AddStore({ addProductModalSetting, editData }) {
  const authContext = useContext(AuthContext);

  const [form, setForm] = useState({
    name: "",
    category: "Pharmacy", // ✅ Default change
    address: "",
    city: "",
  });

  const [open, setOpen] = useState(true);

  // ✅ Edit Mode
  useEffect(() => {
    if (editData) {
      setForm({
        name: editData.name,
        category: editData.category,
        address: editData.address,
        city: editData.city,
      });
    }
  }, [editData]);

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitHandler = async () => {
    if (!form.name || !form.city || !form.address) {
      alert("All fields required ⚠️");
      return;
    }

    const url = editData
      ? `http://localhost:4000/api/store/update/${editData._id}`
      : "http://localhost:4000/api/store/add";

    const method = editData ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method: method,
        headers: { "Content-type": "application/json" },
        body: JSON.stringify({ ...form, userId: authContext.user }),
      });

      if (res.ok) {
        alert(editData ? "STORE UPDATED ✅" : "STORE ADDED ✅");
        addProductModalSetting();
      } else {
        alert("Error handling request ❌");
      }
    } catch (err) {
      console.log(err);
      alert("Server error ❌");
    }
  };

  return (
    <Transition.Root show={open} as={Fragment}>
      <Dialog as="div" className="relative z-10" onClose={addProductModalSetting}>
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />

        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="bg-white p-6 rounded-lg shadow-xl w-full max-w-md">

            <h2 className="text-xl font-bold mb-4">
              {editData ? "Update Store" : "Store Information"}
            </h2>

            <div className="grid gap-4">

              <input
                name="name"
                placeholder="Store Name"
                value={form.name}
                onChange={handleInputChange}
                className="border p-2 rounded"
              />

              <input
                name="city"
                placeholder="City"
                value={form.city}
                onChange={handleInputChange}
                className="border p-2 rounded"
              />

              {/* ✅ UPDATED CATEGORY DROPDOWN */}
              <select
                name="category"
                value={form.category}
                onChange={handleInputChange}
                className="border p-2 rounded"
              >
                <option value="Pharmacy">Pharmacy</option> {/* ✅ Added */}
                <option value="Groceries">Groceries</option>
                <option value="Electronics">Electronics</option>
                <option value="Wholesale">Wholesale</option>
                <option value="SuperMart">SuperMart</option>
              </select>

              <textarea
                name="address"
                placeholder="Address"
                value={form.address}
                onChange={handleInputChange}
                className="border p-2 rounded"
              />

            </div>

            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={submitHandler}
                className="bg-blue-600 text-white px-4 py-2 rounded font-semibold"
              >
                {editData ? "Update Now" : "Add Store"}
              </button>

              <button
                onClick={addProductModalSetting}
                className="border px-4 py-2 rounded text-gray-600"
              >
                Cancel
              </button>
            </div>

          </Dialog.Panel>
        </div>
      </Dialog>
    </Transition.Root>
  );
}