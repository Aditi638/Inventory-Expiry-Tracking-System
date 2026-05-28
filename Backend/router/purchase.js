const express = require("express");
const app = express();
const purchase = require("../controller/purchase");

// Add Purchase
app.post("/add", purchase.addPurchase);

// Get All Purchase Data
app.get("/get/:userID", purchase.getPurchaseData);

// Get Total Purchase Amount
app.get("/get/:userID/totalpurchaseamount", purchase.getTotalPurchaseAmount);

// ✅ Edit ke liye Update Route (PUT Method)
app.put("/update/:id", purchase.updatePurchase);

// ✅ Delete ke liye Delete Route (DELETE Method)
app.delete("/delete/:id", purchase.deletePurchase);

module.exports = app;

// API Endpoints for reference:
// http://localhost:4000/api/purchase/add (POST)
// http://localhost:4000/api/purchase/get/:userID (GET)
// http://localhost:4000/api/purchase/update/:id (PUT)
// http://localhost:4000/api/purchase/delete/:id (DELETE)
