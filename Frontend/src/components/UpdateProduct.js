import { Fragment, useRef, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";

export default function UpdateProduct({
  updateProductData,
  updateModalSetting,
  handlePageUpdate,
}) {
  // ✅ 1. Destructure mein 'batch' ko 'batchNo' kar diya
  const { _id, name, manufacturer, description, stock, batchNo, mfgDate, expiryDate } = updateProductData;

  const [product, setProduct] = useState({
    _id: _id,
    name: name,
    manufacturer: manufacturer,
    description: description,
    stock: stock || 0,
    batchNo: batchNo || "", // ✅ 2. Yahan bhi batchNo
    mfgDate: mfgDate || "",
    expiryDate: expiryDate || "",
  });

  const [open, setOpen] = useState(true);
  const cancelButtonRef = useRef(null);

  const handleInputChange = (key, value) => {
    setProduct({ ...product, [key]: value });
  };

  const updateProduct = () => {
    fetch(`http://localhost:4000/api/product/update/${product._id}`, {
      method: "PUT",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(product),
    })
      .then((res) => res.json())
      .then(() => {
        alert("Product Updated ✅");
        handlePageUpdate();
        updateModalSetting();
      })
      .catch((err) => {
        console.log(err);
        alert("Update Failed ❌");
      });
  };

  return (
    <Transition.Root show={open} as={Fragment}>
      <Dialog
        as="div"
        className="relative z-10"
        initialFocus={cancelButtonRef}
        onClose={() => updateModalSetting()}
      >
        <Transition.Child as={Fragment}>
          <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
        </Transition.Child>

        <div className="fixed inset-0 z-10 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
            <Dialog.Panel className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg p-6">
              
              <h2 className="text-xl font-bold text-gray-900 mb-6 border-b pb-2">
                Update Product Details
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                {/* Product Name */}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                  <input
                    type="text"
                    name="name"
                    value={product.name}
                    onChange={(e) => handleInputChange(e.target.name, e.target.value)}
                    className="border border-gray-300 rounded-md p-2 w-full focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                {/* Manufacturer */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Manufacturer</label>
                  <input
                    type="text"
                    name="manufacturer"
                    value={product.manufacturer}
                    onChange={(e) => handleInputChange(e.target.name, e.target.value)}
                    className="border border-gray-300 rounded-md p-2 w-full"
                  />
                </div>

                {/* Batch Number - FIXED NAME HERE */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Batch Number</label>
                  <input
                    type="text"
                    name="batchNo" // ✅ 3. Name match with Schema
                    value={product.batchNo} // ✅ 4. Value match with State
                    onChange={(e) => handleInputChange(e.target.name, e.target.value)}
                    className="border border-gray-300 rounded-md p-2 w-full"
                    placeholder="e.g. B123"
                  />
                </div>

                {/* Stock */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
                  <input
                    type="number"
                    name="stock"
                    value={product.stock}
                    onChange={(e) => handleInputChange(e.target.name, e.target.value)}
                    className="border border-gray-300 rounded-md p-2 w-full"
                  />
                </div>

                {/* MFG Date */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">MFG Date</label>
                  <input
                    type="date"
                    name="mfgDate"
                    value={product.mfgDate}
                    onChange={(e) => handleInputChange(e.target.name, e.target.value)}
                    className="border border-gray-300 rounded-md p-2 w-full text-sm"
                  />
                </div>

                {/* Expiry Date */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                  <input
                    type="date"
                    name="expiryDate"
                    value={product.expiryDate}
                    onChange={(e) => handleInputChange(e.target.name, e.target.value)}
                    className="border border-gray-300 rounded-md p-2 w-full text-sm"
                  />
                </div>

                {/* Description */}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    name="description"
                    rows="3"
                    value={product.description}
                    onChange={(e) => handleInputChange(e.target.name, e.target.value)}
                    className="border border-gray-300 rounded-md p-2 w-full"
                  />
                </div>
              </div>

              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-50"
                  onClick={() => updateModalSetting()}
                  ref={cancelButtonRef}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500"
                  onClick={updateProduct}
                >
                  Update Product
                </button>
              </div>

            </Dialog.Panel>
          </div>
        </div>
      </Dialog>
    </Transition.Root>
  );
}