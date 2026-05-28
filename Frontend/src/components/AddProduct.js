import { Fragment, useContext, useRef, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import AuthContext from "../AuthContext";

export default function AddProduct({
  addProductModalSetting,
  handlePageUpdate,
}) {
  const authContext = useContext(AuthContext);

  const [product, setProduct] = useState({
    userId: "",
    name: "",
    manufacturer: "",
    description: "",
    stock: 0,
    batchNo: "",
    mfgDate: "",
    expiryDate: "",
  });

  const [open, setOpen] = useState(true);
  const cancelButtonRef = useRef(null);

  const handleInputChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const addProduct = (e) => {
    e.preventDefault();

    const finalProduct = {
      ...product,
      userId: authContext.user,
    };
    fetch("http://localhost:4000/api/product/add", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(finalProduct),
    })
      .then((res) => res.json())
      .then(() => {
        alert("Product ADDED ✅");
        handlePageUpdate();
        addProductModalSetting();
      })
      .catch(() => {
        alert("Error adding product ❌");
      });
  };

  return (
    <Transition.Root show={open} as={Fragment}>
      {/* ✅ FIX HERE */}
      <Dialog
        as="div"
        className="relative z-10"
        onClose={() => setOpen(false)}
      >
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75" />

        <div className="fixed inset-0 z-10 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Dialog.Panel className="bg-white rounded-lg p-6 w-full max-w-lg">
              
              <h2 className="text-lg font-semibold mb-4">Add Product</h2>

              <form onSubmit={addProduct}>
                <div className="grid gap-4">

                  <input
                    type="text"
                    name="name"
                    placeholder="Product Name"
                    value={product.name}
                    onChange={handleInputChange}
                    className="border p-2"
                    required
                  />

                  <input
                    type="text"
                    name="manufacturer"
                    placeholder="Manufacturer"
                    value={product.manufacturer}
                    onChange={handleInputChange}
                    className="border p-2"
                    required
                  />

                  <input
                    type="number"
                    name="stock"
                    placeholder="Stock"
                    value={product.stock}
                    onChange={handleInputChange}
                    className="border p-2"
                    required
                  />

                  <input
                    type="text"
                    name="batchNo"
                    placeholder="Batch Number"
                    value={product.batchNo}
                    onChange={handleInputChange}
                    className="border p-2"
                    required
                  />

                  <input
                    type="date"
                    name="mfgDate"
                    value={product.mfgDate}
                    onChange={handleInputChange}
                    className="border p-2"
                    required
                  />

                  <input
                    type="date"
                    name="expiryDate"
                    value={product.expiryDate}
                    onChange={handleInputChange}
                    className="border p-2"
                    required
                  />

                  <textarea
                    name="description"
                    placeholder="Description"
                    value={product.description}
                    onChange={handleInputChange}
                    className="border p-2"
                  />

                </div>

                <div className="mt-4 flex justify-end">
                  <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                  >
                    Add Product
                  </button>

                  <button
                    type="button"
                    className="ml-2 border px-4 py-2 rounded"
                    onClick={() => addProductModalSetting()}
                  >
                    Cancel
                  </button>
                </div>

              </form>

            </Dialog.Panel>
          </div>
        </div>
      </Dialog>
    </Transition.Root>
  );
}