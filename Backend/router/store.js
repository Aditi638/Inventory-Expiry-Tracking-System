const express = require("express");
const router = express.Router(); 
const store = require("../controller/store");

// 1. Add Store
router.post("/add", store.addStore);

// 2. Get All Stores
router.get("/get/:userID", store.getAllStores);

// 3. ✅ NEW: Total + Previous Stores (IMPORTANT 🔥)
router.get("/get/:userID/totalstores", store.getTotalStores);

// 4. Delete Store
router.delete("/delete/:id", store.deleteStore);

// 5. Update Store
router.put("/update/:id", store.updateStore);

module.exports = router;