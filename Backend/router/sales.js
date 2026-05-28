const express = require("express");
const router = express.Router(); 
const sales = require("../controller/sales");

// Add Sales
router.post("/add", sales.addSales);

// ✅ FIXED: Get Monthly Sales (Added :userID)
// Frontend ID bhej raha hai, isliye yahan :userID likhna zaroori hai
router.get("/getmonthly/:userID", sales.getMonthlySales);

// Get All Sales
router.get("/get/:userID", sales.getSalesData);

// Get Total Sales Amount
router.get("/get/:userID/totalsaleamount", sales.getTotalSalesAmount);

// Delete Route
router.delete("/delete/:id", sales.deleteSales);

// Update Route
router.put("/update/:id", sales.updateSales);

module.exports = router;