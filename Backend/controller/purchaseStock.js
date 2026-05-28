const Product = require("../models/Product");

const purchaseStock = async (productID, purchaseStockData) => {
  try {
    // 🔍 product fetch
    const product = await Product.findById(productID);

    if (!product) {
      console.log("Product not found");
      return;
    }

    // ✅ SAFE NUMBER CONVERSION (MAIN FIX 🔥)
    const currentStock = Number(product.stock) || 0;
    const purchaseQty = Number(purchaseStockData) || 0;

    const updatedStock = currentStock + purchaseQty;

    // ✅ update stock
    product.stock = updatedStock;
    await product.save();

    console.log("Updated Stock:", updatedStock);

  } catch (error) {
    console.error("Error updating Purchase stock:", error);
  }
};

module.exports = purchaseStock;