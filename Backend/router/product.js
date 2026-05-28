const express = require("express");
const router = express.Router();

// Controller import
const product = require("../controller/product");

// 1. Add Product
router.post("/add", product.addProduct);

// 2. Get All Products
router.get("/get/:userId", product.getAllProducts);

// 3. Get Total + Previous Products
router.get("/get/:userId/totalproducts", product.getTotalProducts);

// ✅ FIXED: Delete Product (IMPORTANT 🔥)
router.delete("/delete/:id", product.deleteSelectedProduct);

// 5. Update Product
router.put("/update/:id", product.updateSelectedProduct);

// 6. Search Product
router.get("/search", product.searchProduct);

module.exports = router;